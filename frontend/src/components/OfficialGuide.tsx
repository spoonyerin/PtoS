import { useEffect, useRef, useState } from 'react'
import { guideCategories, guideOrganizations, type GuideOrganization } from '../officialGuideData'
import { Icon } from './Icons'

const normalize = (text: string) => text.replace(/\s/g, '').toLocaleLowerCase()
const matches = (item: GuideOrganization, query: string) => normalize([item.name, ...item.aliases, guideCategories.find(category => category.id === item.categoryId)?.name].join(' ')).includes(normalize(query))

export function OfficialGuide({ onBack }: { onBack: () => void }) {
  const [categoryId, setCategoryId] = useState<string | null>(null)
  const [organization, setOrganization] = useState<GuideOrganization | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedOrganization, setSelectedOrganization] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [added, setAdded] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const category = guideCategories.find(item => item.id === categoryId)
  const title = organization?.name ?? category?.name ?? '공식 확인 가이드'
  const query = search.trim()
  const results = guideOrganizations.filter(item => (!categoryId || item.categoryId === categoryId) && matches(item, query))
  useEffect(() => { heading.current?.focus(); window.scrollTo(0, 0) }, [title])
  function back() {
    setSearch('')
    if (organization) setOrganization(null)
    else if (category) setCategoryId(null)
    else onBack()
  }
  function openOrganization(item: GuideOrganization) {
    setSelectedCategory(item.categoryId)
    setCategoryId(item.categoryId)
    setSelectedOrganization(item.id)
    setOrganization(item)
    setSearch('')
  }
  const organizationList = (items: GuideOrganization[], showCategory = false) => <div className="guide-carriers">
    {items.map(item => <button key={item.id} aria-pressed={selectedOrganization === item.id} onClick={() => openOrganization(item)}>
      <span>{item.name}{showCategory && <small>{guideCategories.find(category => category.id === item.categoryId)?.name}</small>}</span><Icon name="chevron" />
    </button>)}
  </div>
  return <>
    <header className="page-header guide-header">
      <button className="icon-button" aria-label={category ? '이전 가이드로 돌아가기' : '가족 보호로 돌아가기'} onClick={back}><Icon name="back" /></button>
      <h1 ref={heading} tabIndex={-1}>{title}</h1>
    </header>
    <main id="main" tabIndex={-1} className="official-guide-main">
      {!organization && <>
        {category && <p className="guide-help">확인하고 싶은 {category.id === 'delivery' ? '택배사' : '기관·서비스'}를 선택하세요.</p>}
        <label className="sr-only" htmlFor="guide-search">기관·은행·택배사 검색하기</label>
        <input id="guide-search" className="guide-search" placeholder="기관·은행·택배사 검색하기" value={search} onChange={e => setSearch(e.target.value)} />
      </>}
      {!category ? <>
        <h2>{query ? '검색한 기관·서비스' : '어떤 분야인가요?'}</h2>
        {query ? organizationList(results, true) : <div className="guide-category-grid">{guideCategories.map(item => <button key={item.id} aria-pressed={selectedCategory === item.id} onClick={() => { setSelectedCategory(item.id); setCategoryId(item.id); setSearch('') }}>
          <span className="guide-category-top"><span className="guide-category-icon">{item.asset ? <span style={{ maskImage: `url('/assets/${encodeURIComponent(item.asset)}')`, WebkitMaskImage: `url('/assets/${encodeURIComponent(item.asset)}')` }} /> : '•••'}</span><Icon name="chevron" /></span>
          <strong>{item.name}</strong><small>{item.description}</small>
        </button>)}</div>}
        {query && !results.length && <p className="guide-help">일치하는 기관이 없어요. 다른 이름으로 검색하거나 기관 추가를 요청해 주세요.</p>}
        <p className="guide-add">찾는 기관이 없나요? <button onClick={() => { setAdded(false); dialog.current?.showModal() }}>추가 요청하기</button></p>
      </> : !organization ? <>
        {organizationList(results)}
        {!results.length && <p className="guide-help">일치하는 기관이 없어요. 다른 이름으로 검색해 주세요.</p>}
      </> : <>
        <h2 className="guide-detail-title">{organization.title.split('\n').map((line, index) => <span key={line}>{index > 0 && <br />}{line}</span>)}</h2>
        <ul className="guide-advice">{organization.advice.map(([label, detail]) => <li key={label}>
          <span className="guide-check" aria-hidden="true" /><div><strong>{label}</strong><p>{detail}</p></div>
        </li>)}</ul>
        <h2 className="guide-links-title">공식 경로로 바로 확인하기</h2>
        <div className="guide-official-links">{organization.links.map(link => <a key={link.href} href={link.href} {...(link.href.startsWith('https:') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          <span><strong>{link.label}</strong><small>{link.detail}</small></span><Icon name="chevron" />
        </a>)}</div>
        <p className="guide-source">조사 기준 {organization.checkedAt.replaceAll('-', '.')} · <a href={organization.sourceUrl} target="_blank" rel="noopener noreferrer">공식 안내 근거 보기</a></p>
      </>}
    </main>
    <dialog ref={dialog} aria-labelledby="guide-add-title" className="guide-add-dialog"><form onSubmit={e => { e.preventDefault(); setAdded(true) }}><h2 id="guide-add-title">기관 추가 요청</h2>{added ? <p role="status">요청 접수 기능은 준비 중이라 보내지 않았어요.</p> : <><label>기관 이름<input required maxLength={40} placeholder="기관 이름 입력" /></label><p>요청 접수 기능은 준비 중이에요. 입력한 내용은 보내지 않아요.</p><button className="primary-button" type="submit">요청하기</button></>}<button type="button" className="family-outline-button" onClick={() => dialog.current?.close()}>닫기</button></form></dialog>
  </>
}
