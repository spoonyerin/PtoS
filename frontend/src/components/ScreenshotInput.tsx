import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { Icon } from './Icons'
import { useOcr, useOcrReview } from '../hooks/useOcr'
import { characterCount } from '../input'
import { LlmReviewNotice } from './LlmReviewNotice'

type Props = {
  visible?: boolean
  loading: boolean
  analysisError: string | null
  onChange: () => void
  onSubmit: (text: string) => void
}
const MAX_BYTES = 10 * 1024 * 1024
const MAX_PIXELS = 20_000_000
// Hide the requested general explanation copy; retain image-specific diagnostics.
const hiddenOcrNotices = new Set([
  'OCR은 글자·URL을 빠뜨리거나 잘못 읽을 수 있어요. 원본과 비교해 전체 내용을 수정하고 확인해주세요. 누락된 내용은 자동 복원하지 않아요.',
  '아직 위험 분석을 하지 않았고 URL을 열거나 평판 조회하지 않았어요.',
])

export function ScreenshotInput(props: Props) {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [fileError, setFileError] = useState<string | null>(null)
  const [text, setText] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const [reviewOpen, setReviewOpen] = useState(false)
  const reviewDialog = useRef<HTMLDialogElement>(null)
  const reviewHeading = useRef<HTMLHeadingElement>(null)
  const readButton = useRef<HTMLButtonElement>(null)
  const visible = props.visible !== false
  const selection = useRef(0)
  const fileInput = useRef<HTMLInputElement>(null)
  const ocr = useOcr()
  const review = useOcrReview(text, !!ocr.result)
  useEffect(() => {
    if (ocr.result) {
      setText(ocr.result.text)
      setConfirmed(false)
      setReviewOpen(true)
    }
  }, [ocr.result])
  useLayoutEffect(() => {
    const dialog = reviewDialog.current
    if (!dialog) return
    if (reviewOpen && visible) {
      if (!dialog.open) {
        dialog.showModal()
        reviewHeading.current?.focus({ preventScroll: true })
      }
    } else if (dialog.open) {
      dialog.close()
      if (visible) readButton.current?.focus({ preventScroll: true })
    }
  }, [reviewOpen, visible])
  useEffect(() => {
    if (!reviewOpen || !visible) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [reviewOpen, visible])
  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview)
    },
    [preview],
  )
  useEffect(
    () => () => {
      selection.current++
    },
    [],
  )

  function clear(resetInput = true) {
    if (resetInput && fileInput.current) fileInput.current.value = ''
    selection.current++
    setReviewOpen(false)
    setFile(null)
    setPreview(null)
    setFileError(null)
    setText('')
    setConfirmed(false)
    ocr.reset()
    props.onChange()
  }
  async function select(value: File | undefined) {
    clear(false)
    if (!value) return
    const id = selection.current
    if (!/\.(?:jpe?g|png)$/i.test(value.name)) {
      setFileError('JPG·PNG 파일을 선택해주세요.')
      return
    }
    if (!value.size || value.size > MAX_BYTES) {
      setFileError(
        '빈 파일은 사용할 수 없어요. 10 MiB 이하 JPG·PNG를 선택해주세요.',
      )
      return
    }
    try {
      const signature = new Uint8Array(await value.slice(0, 8).arrayBuffer())
      if (id !== selection.current) return
      const png = [137, 80, 78, 71, 13, 10, 26, 10].every(
        (v, i) => signature[i] === v,
      )
      const jpg =
        signature[0] === 255 && signature[1] === 216 && signature[2] === 255
      if (!png && !jpg)
        throw new Error(
          '실제 JPG·PNG 형식이 아니에요. 다른 이미지를 올리거나 문자로 직접 입력해주세요.',
        )
      setFile(value)
      setPreview(URL.createObjectURL(value))
    } catch (error) {
      if (id === selection.current)
        setFileError(
          error instanceof Error ? error.message : '이미지를 읽지 못했어요.',
        )
    }
  }
  function closeReview() {
    if (props.loading) return
    setReviewOpen(false)
    if (ocr.loading) ocr.reset()
  }
  function readPhoto() {
    if (!file || ocr.loading || props.loading) return
    props.onChange()
    setText('')
    setConfirmed(false)
    setReviewOpen(true)
    void ocr.submit(file)
  }
  function analyze(event: FormEvent) {
    event.preventDefault()
    if (!confirmed || !review.ready || !text.trim() || props.loading) return
    props.onSubmit(text)
  }
  return (
    <div className="screenshot-input">
      <div className={`upload-panel${preview ? ' has-preview' : ''}`}>
        <div className="upload-inner">
          {!preview && (
            <>
              <span className="upload-icon">
                <Icon name="photo" />
                <span>+</span>
              </span>
              <h2>사진을 선택해주세요.</h2>
              <p>(사진, 스크린샷 등)</p>
            </>
          )}
          {!preview && <label className="upload-button" htmlFor="screenshot">
            사진 선택하기
          </label>}
          <input
            ref={fileInput}
            id="screenshot"
            type="file"
            accept=".jpg,.jpeg,.png,image/jpeg,image/png"
            className="sr-only"
            aria-label="스크린샷 선택"
            disabled={props.loading}
            onChange={(event) => {
              void select(event.target.files?.[0])
            }}
          />
          {preview && (
            <>
              <div className="photo-preview-stage">
                <img
                  src={preview}
                  alt="선택한 스크린샷 미리보기"
                  onLoad={(event) => {
                    if (
                      event.currentTarget.naturalWidth *
                        event.currentTarget.naturalHeight >
                      MAX_PIXELS
                    ) {
                      clear()
                      setFileError(
                        '2,000만 화소 이하로 줄여주세요. 또는 문자로 직접 입력해주세요.',
                      )
                    }
                  }}
                  onError={() => {
                    clear()
                    setFileError(
                      '이미지를 읽지 못했어요. 다시 저장해 올리거나 문자로 직접 입력해주세요.',
                    )
                  }}
                />
                <button
                  type="button"
                  className="photo-remove"
                  aria-label="선택한 사진 삭제"
                  disabled={props.loading}
                  onClick={() => clear()}
                >
                  <Icon name="close" />
                </button>
              </div>
              <button type="button" className="photo-reselect" disabled={props.loading} onClick={() => fileInput.current?.click()}>
                <Icon name="photo" />다시 선택하기
              </button>
            </>
          )}
        </div>
      </div>
      <p className="hint">
        JPG·PNG 한 장, 10 MiB·2,000만 화소 이하. 이름·전화번호 같은 개인정보가
        보이면 가리고 올려 주세요.
      </p>
      {fileError && (
        <p role="alert" className="error-message">
          {fileError}
        </p>
      )}
      {
        <button
          type="button"
          className="primary-button"
          // First read the image; the review form still requires confirmation before risk analysis.
          aria-label={ocr.loading ? '글자 읽는 중…' : '사진 글자 읽기'}
          disabled={!file || ocr.loading || props.loading}
          ref={readButton}
          onClick={readPhoto}
        >
          <Icon name="search" />
          {ocr.loading ? '글자 읽는 중…' : '사진 글자 읽기'}
        </button>
      }
      {ocr.result && !reviewOpen && <button type="button" className="secondary-button ocr-reopen" onClick={() => setReviewOpen(true)}>추출 내용 다시 확인하기</button>}
      <dialog ref={reviewDialog} className="ocr-review-dialog" aria-labelledby="ocr-review-title" aria-describedby={ocr.result ? 'ocr-review-description' : undefined}
        onCancel={event => { event.preventDefault(); closeReview() }}>
        <header className="ocr-review-header">
          <h2 id="ocr-review-title" ref={reviewHeading} tabIndex={-1}>추출 내용 확인·수정</h2>
          <button type="button" className="icon-button" aria-label="추출 내용 팝업 닫기" disabled={props.loading} onClick={closeReview}><Icon name="close" /></button>
        </header>
        {ocr.loading ? <div className="ocr-review-state" role="status"><span className="ocr-reading-spinner" aria-hidden="true" /><p>사진에서 글자를 읽고 있어요.</p></div>
          : ocr.error ? <div className="ocr-review-state"><p role="alert">{ocr.error}</p><button type="button" className="secondary-button" onClick={readPhoto}>다시 읽기</button></div>
          : ocr.result && <form className="ocr-review-form" onSubmit={analyze} noValidate>
            <div className="ocr-review-body">
              <p id="ocr-review-description" className="ocr-review-copy">내용을 확인하고, 필요한 부분을 수정하거나 개인정보를 가려 주세요.</p>
              {ocr.result.warnings.filter(warning => !hiddenOcrNotices.has(warning)).map(warning => <p className="hint" key={warning}>{warning}</p>)}
              <label className="sr-only" htmlFor="ocr-text">추출한 문자와 URL (수정 가능)</label>
              <textarea id="ocr-text" rows={8} value={text} disabled={props.loading}
                onChange={event => { setText(event.target.value); setConfirmed(false); props.onChange() }} />
              <p className="ocr-review-count">{characterCount(text).toLocaleString()} / 10,000자</p>
              <section className="ocr-review-link-section" aria-labelledby="ocr-urls">
                <h3 id="ocr-urls">문자에서 찾은 URL 링크</h3>
                <p className="ocr-review-link-help">정확한 글자를 확인할 수 없으면 복사하여 ‘문자 확인하기’를 사용해 주세요.</p>
                {review.loading ? <p className="hint" role="status">링크를 확인하고 있어요.</p>
                  : review.error ? <><p role="alert">{review.error}</p><button type="button" className="secondary-button" onClick={review.retry}>링크 다시 확인하기</button></>
                    : review.urls.length ? <ul className="ocr-review-urls">{review.urls.map((url, i) => <li key={i}>
                      <span>{url.original_url}</span>
                      {url.validation_status !== 'valid' && <p>사진 속 주소와 같은지 다시 확인해 주세요.</p>}
                      {url.warnings.map(warning => <p key={warning}>{warning}</p>)}
                    </li>)}</ul>
                      : <p className="hint">읽어 온 내용에서 링크를 찾지 못했어요. 사진에 링크가 있다면 위 내용을 확인해 주세요.</p>}
              </section>
            </div>
            <div className="ocr-review-footer">
              <label className="ocr-review-confirm"><input type="checkbox" checked={confirmed}
                disabled={!review.ready || props.loading || !text.trim()} onChange={event => setConfirmed(event.target.checked)} />
                <span>사진과 비교해 내용과 링크를 확인했어요.</span>
              </label>
              {props.analysisError && <p className="error-message" role="alert">{props.analysisError}</p>}
              <LlmReviewNotice />
              <button className="primary-button" type="submit" disabled={!confirmed || !review.ready || props.loading || !text.trim()}>
                {props.loading ? '분석 요청 중…' : '확인한 내용으로 분석하기'}
              </button>
            </div>
          </form>}
      </dialog>
    </div>
  )
}
