export default function Banner({ children, withImage = false }) {
  return (
    <section className={withImage ? 'page-hero with-image' : 'page-hero'}>
      {children}
    </section>
  )
}
