// סמן הכתיבה הוא הסימן של Igent: האות I בלוגו, תחילת כל תשובה, וההמתנה לתשובה
export default function Caret({ className = '' }: { className?: string }) {
  return (
    <svg className={`caret ${className}`} viewBox="0 0 12 24" aria-hidden="true">
      <path d="M1.5 2C4.3 2 6 3.2 6 5.5v13c0 2.3-1.7 3.5-4.5 3.5M10.5 2C7.7 2 6 3.2 6 5.5M6 18.5c0 2.3 1.7 3.5 4.5 3.5" />
    </svg>
  )
}
