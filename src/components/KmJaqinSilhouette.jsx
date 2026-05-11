/**
 * KM Jaqin — официальный концепт-арт без белого фона.
 * Используем CSS filter для инверсии + mix-blend-mode для прозрачности:
 *   1. invert(1) — белые линии становятся чёрными, белый фон — чёрным
 *   2. mix-blend-mode: screen — чёрные пиксели "исчезают" на любом фоне,
 *      остаётся только контур (который после invert стал белым)
 * Итог: прозрачный фон, белый/золотой контур машины.
 */
export default function KmJaqinSilhouette({ style = {} }) {
  return (
    <div style={{
      position: 'relative',
      width: '100%',
      maxWidth: '660px',
      flexShrink: 0,
      ...style,
    }}>
      <img
        src="/images/km-jaqin-silhouette.jpg"
        alt="KM Jaqin"
        draggable={false}
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          userSelect: 'none',
          pointerEvents: 'none',
          // Шаг 1: инвертируем — белые линии → тёмные, белый фон → чёрный
          // Шаг 2: mix-blend-mode:screen убирает чёрный (=прозрачный) фон,
          //        оставляет только светлые линии контура
          filter: 'invert(1) brightness(0.88) contrast(1.15)',
          mixBlendMode: 'screen',
          opacity: 0.90,
        }}
      />
    </div>
  );
}
