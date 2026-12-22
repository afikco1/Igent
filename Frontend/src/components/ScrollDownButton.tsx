import { useEffect, useState } from 'react'

// כמה פיקסלים מהסוף עדיין נחשבים "בסוף השיחה"
const END_MARGIN = 100

export default function ScrollDownButton() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    function update() {
      const page = document.documentElement
      const hiddenBelow = page.scrollHeight - window.innerHeight - window.scrollY
      setIsVisible(hiddenBelow > END_MARGIN)
    }

    // הגובה של הדף משתנה גם בלי גלילה, למשל כשמגיעה תשובה ארוכה
    const heightObserver = new ResizeObserver(update)
    heightObserver.observe(document.body)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
      heightObserver.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  function scrollToEnd() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  if (!isVisible) return null

  return (
    <button
      type="button"
      className="scroll-down"
      aria-label="Go to the latest message"
      title="Go to the latest message"
      // הלחיצה לא לוקחת את המיקוד מתיבת הכתיבה
      onMouseDown={(event) => event.preventDefault()}
      onClick={scrollToEnd}
    >
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M10 4v12M5 11l5 5 5-5" />
      </svg>
    </button>
  )
}
