import { useEffect, useState } from 'react'
import type { FamilyRequestItem } from '../../api/family'
import { useFamily } from '../../hooks/useFamily'
import { readDeviceToken } from '../../family/deviceToken'
import { formatTime, replyText } from '../../family/labels'
import { Icon } from '../Icons'

export function FamilyNotificationButton({ onClick }: { onClick: () => void }) {
  const { summary, available } = useFamily()
  const requests = available ? summary?.waiting_requests ?? 0 : 0
  const replies = available ? summary?.new_replies ?? 0 : 0
  const total = requests + replies
  return <button className="icon-button notification-trigger" aria-label="알림" aria-describedby="notification-count" onClick={onClick}>
    <img className="header-asset-icon" src="/assets/icon_notification_rm.png" width="36" height="36" alt="" />
    <span className="sr-only" id="notification-count">확인 대기 요청 {requests}건, 새 의견 {replies}건</span>
    {total > 0 && <span className="notification-badge" aria-hidden="true">{total > 99 ? '99+' : total}</span>}
  </button>
}

type Notice = { item: FamilyRequestItem; kind: 'request' | 'reply'; time: string }
export function FamilyNotifications({ onOpen }: { onOpen: (id: string) => void }) {
  const family = useFamily()
  const [items, setItems] = useState<Notice[] | null>(null)
  const [error, setError] = useState('')
  const [revision, setRevision] = useState(0)
  const ready = family.available && !!family.summary
  const waiting = family.summary?.waiting_requests ?? 0
  const newReplies = family.summary?.new_replies ?? 0
  useEffect(() => { void family.refresh() }, [family.refresh])
  useEffect(() => {
    let active = true
    setItems(null)
    setError('')
    if (!ready) return
    // Lists do not mark requests/opinions as viewed. Only opening the detail does.
    Promise.all([family.actions.listRequests('received'), family.actions.listRequests('sent')])
      .then(([received, sent]) => {
        if (!active) return
        const notices: Notice[] = [
          ...received.filter(item => !item.reply).map(item => ({ item, kind: 'request' as const, time: item.created_at })),
          ...sent.filter(item => item.reply).map(item => ({ item, kind: 'reply' as const, time: item.reply!.replied_at })),
        ]
        notices.sort((a, b) => Date.parse(b.time) - Date.parse(a.time))
        setItems(notices)
      })
      .catch(e => { if (active) setError(e instanceof Error ? e.message : '알림을 불러오지 못했어요.') })
    return () => { active = false }
  }, [ready, family.actions, waiting, newReplies, revision])
  const retry = () => { void family.refresh(); setRevision(value => value + 1) }
  if (!family.available) return <p className="notification-empty">지금은 가족 알림을 확인할 수 없어요. 서버 연결과 가족 보호 이용 상태를 확인해 주세요.</p>
  if (!family.summary) return family.loading ? <p role="status">알림을 확인하고 있어요.</p>
    : readDeviceToken() ? <div><p role="alert">가족 정보를 불러오지 못했어요.</p><button className="secondary-button" onClick={retry}>다시 불러오기</button></div>
      : <p className="notification-empty">아직 알림이 없어요. 가족을 연결하면 확인 요청과 의견을 여기서 볼 수 있어요.</p>
  return <div className="family-notifications">
    <p className="notification-summary" role="status">확인 대기 요청 {waiting}건 · 새 의견 {newReplies}건</p>
    {error ? <div><p role="alert">{error}</p><button className="secondary-button" onClick={retry}>다시 불러오기</button></div>
      : !items ? <p role="status">알림을 불러오고 있어요.</p>
        : !items.length ? <p className="notification-empty">아직 확인할 요청이나 도착한 의견이 없어요.</p>
          : <ul className="notification-list" aria-label="최근 가족 알림">{items.map(({ item, kind, time }) => <li key={`${kind}-${item.id}`}>
            <button className="notification-item" onClick={() => onOpen(item.id)}>
              <span><span><strong>{item.name}</strong> 님이 {kind === 'request' ? '문자 확인을 요청했어요.' : '의견을 보냈어요.'}</span>
                {kind === 'reply' && item.reply && <span className="notification-reply">{replyText(item.reply)}</span>}
                <small>{formatTime(time)}</small></span><Icon name="chevron" />
            </button>
          </li>)}</ul>}
  </div>
}
