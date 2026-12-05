const LOGO_URL =
  'https://laghozveovyxmgvklorg.supabase.co/storage/v1/object/public/posts/resources/logo.png'

function Logo({ className }) {
  return <img src={LOGO_URL} alt="InstaCUN" className={className} />
}

export default Logo
