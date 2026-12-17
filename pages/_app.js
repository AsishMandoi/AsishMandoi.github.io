import '../styles/global.css'
import 'katex/dist/katex.min.css'
import 'remark-github-blockquote-alert/alert.css'
import { nextSans, nextMono, nextSerif, nextWild } from '../styles/fonts'
import Theme from '../components/theme'

export default function App({ Component, pageProps }) {
  return (
    <div id='fonts' className={`${nextSans.variable} ${nextMono.variable} ${nextSerif.variable} ${nextWild.variable}`}>
      <Theme>
        <Component {...pageProps} />
      </Theme>
    </div>
  );
}
