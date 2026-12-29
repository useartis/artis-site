import { Fecho } from '../components/Fecho.tsx';
import { Navbar } from '../components/Navbar.tsx';

export default function Home() {
  return (
    <>
      <Navbar atual="home" />
      <main id="conteudo" data-atras-do-menu />
      <Fecho />
    </>
  );
}
