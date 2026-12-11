import { NimlothMark } from "@/components/nimloth-mark";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__brand">
          <NimlothMark className="site-footer__mark" />
          Nimloth Capital
        </p>
        <p>&copy; 2026</p>
      </div>
    </footer>
  );
}
