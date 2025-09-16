import Link from "next/link";


function HomePage() {
  return <>
  <h1>Home Page</h1>
  <ul>
    <li><Link href="/news/next-is-great">NextJS is a Great Framework</Link></li>
    <li><Link href="/news/something-else">Something Else</Link></li>
  </ul>
  </>
}

export default HomePage;
