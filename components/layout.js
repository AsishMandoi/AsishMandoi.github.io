import { GoogleAnalytics } from '@next/third-parties/google'
import Head from 'next/head'
import Image from 'next/image'
import theme from './theme.module.css'
import Link from 'next/link'
import styles from './layout.module.css'
import utilStyles from '../styles/utils.module.css'
import Footer from './footer'
import Navbar from './navbar'
import Navlist from './navlist'

const name = 'Asish Mandoi'
const GTM_ID = 'GTM-55MS93B8'
const GA_ID = 'G-6P2424X2JD'

export const siteTitle = name

const quoteMap = {
  about: {
    quote: "There is no gene for the human spirit.",
    source: "Gattaca (1997)"
  },
  blogs: {
    quote: "Bad art is more tragically beautiful than good art because it documents human failure.",
    source: "Tristan Rêveur"
  }
  // ,
  // contact: {
  //   quote: "If you want to go fast, go alone. If you want to go far, go together.",
  //   source: "African proverb"
  // },
  // default: {
  //   quote: "The only way to do great work is to love what you do.",
  //   source: "Steve Jobs"
  // }
};

function ProfileImage({ home }) {
  const size = home ? 216 : 108

  return (
    <>
      <Image
        priority
        src="/images/profile.webp"
        {...(home ? {
          quality: 100,
          placeholder: 'blur',
          blurDataURL: 'eNFYDS={tR%Ms:~p-o%2%Lxtnj%LxuxZxuELoz-oRjkCn~WBR*R+Rj',
        } : {})}
        className={`${utilStyles.roundedSquare} ${theme.profileLight}`}
        width={size}
        height={size}
        alt={name}
      />
      <Image
        src="/images/profile-night.webp"
        className={`${utilStyles.roundedSquare} ${theme.profileNight}`}
        width={size}
        height={size}
        alt={name}
      />
    </>
  )
}

export default function Layout({ children, home, page, isPost }) {
  return (
    <div className={`${styles.page} ${isPost ? styles.post : ''}`}>
      { <Navbar />}
      <div className={`${styles.container} ${home ? styles.home: ''}`}>
        <Head>
          <link rel="icon" href="/images/favicon.ico" />
          <meta name="description" content="A website powered by Nextjs, designed and built by Asish Mandoi" />
          <meta name="og:title" content={siteTitle} />
          <meta name="image" property="og:image" content="/images/preview-image.png" />
          <meta name="author" content={name} />
          <meta name="google-site-verification" content="ficCh72dFaKHGbPEZnDdUXX-Sr6NgXe2ChzU7_KO4iQ" />
        </Head>
        <GoogleAnalytics gaId={GA_ID} />
        <header className={styles.header}>
          {home ? (
            <>
              <ProfileImage home />
              <h1 className={utilStyles.heading2Xl}>{name}</h1>
            </>
          ) : (
            <>
              <Link href="/" className={utilStyles.imageBg}>
                <ProfileImage />
              </Link>
              {/* <Link href="/" className={utilStyles.colorInherit}>
                <h2 className={utilStyles.headingLrg}>{name}</h2>
              </Link> */}
            </>
          )}
        </header>
        <main>{children}</main>
        {/* {!home && (
          <div className={styles.returnHome}>
            <Link href="/">« Return home</Link>
          </div>
        )} */}
      </div>
      {!home && (page === 'about' || page === 'blogs') && (
        <blockquote className={styles.quote}>
          <p id='quote'><i>{quoteMap[page].quote}</i></p>
          <span className={styles.spoiler}>
            <p id='source'> — {quoteMap[page].source}</p>
          </span>
        </blockquote>
      )}
      <Navlist />
      <Footer />
    </div>
  );
}
