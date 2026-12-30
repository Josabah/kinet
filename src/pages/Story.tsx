import { useRef, useState } from "react";
import { Cpu, Download, Globe, Server, Smartphone } from "lucide-react";
import { toPng } from "html-to-image";
import SeoHead from "@/components/SeoHead";
import { pageSeo } from "@/config/seo";
import "./Story.css";

const KINET_MARK_PATH =
  "M114 60L61 86L61 232L114 258L114 188L191 256L256 256L149 160L252 60L194 60L114 137Z";

const Story = () => {
  const canvasRef = useRef<HTMLElement>(null);
  const [downloading, setDownloading] = useState(false);

  const downloadImage = async () => {
    const node = canvasRef.current;
    if (!node || downloading) {
      return;
    }

    setDownloading(true);

    try {
      const images = [...node.querySelectorAll("img")];
      await Promise.all([
        document.fonts.ready,
        ...images.map((image) => image.decode().catch(() => undefined)),
      ]);

      const width = node.offsetWidth;
      const height = node.offsetHeight;
      const dataUrl = await toPng(node, {
        cacheBust: true,
        pixelRatio: Math.max(2, 1080 / width),
        width,
        height,
        backgroundColor: "#faf9f5",
        style: {
          width: `${width}px`,
          height: `${height}px`,
          maxHeight: "none",
        },
      });

      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = "kinet-solutions-story.png";
      link.click();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <>
      <SeoHead
        title={pageSeo.story.title}
        description={pageSeo.story.description}
        path={pageSeo.story.path}
        noindex
      />

      <main className="story-preview">
        <button
          type="button"
          className="story-download"
          onClick={() => {
            void downloadImage();
          }}
          disabled={downloading}
        >
          <Download aria-hidden="true" />
          <span>{downloading ? "Preparing…" : "Download image"}</span>
        </button>

        <article
          ref={canvasRef}
          className="story-canvas"
          aria-label="Kinet Solutions social story graphic"
        >
          <div className="story-grid" aria-hidden="true" />
          <div className="story-safe">
            <header className="story-identity">
              <img
                className="story-logo"
                src="/kinet-logo-lockup.svg"
                alt="Kinet Solutions"
              />
              <a className="story-talk" href="/contact">
                <span>Start a project</span>
              </a>
            </header>

            <section className="story-message" aria-label="Kinet services">
              <ol className="story-services">
                <li>
                  <Globe strokeWidth={1.5} aria-hidden="true" />
                  <strong>Web applications</strong>
                </li>
                <li>
                  <Server strokeWidth={1.5} aria-hidden="true" />
                  <strong>Backend systems</strong>
                </li>
                <li>
                  <Smartphone strokeWidth={1.5} aria-hidden="true" />
                  <strong>Mobile apps</strong>
                </li>
                <li>
                  <Cpu strokeWidth={1.5} aria-hidden="true" />
                  <strong>AI &amp; automation</strong>
                </li>
              </ol>
            </section>

            <section className="story-work" aria-label="Selected Kinet product interfaces">
              <div className="story-field" aria-hidden="true">
                <svg
                  className="story-field-mark"
                  viewBox="61 60 195 198"
                  preserveAspectRatio="xMidYMid slice"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path fill="#faf9f5" d={KINET_MARK_PATH} />
                </svg>
              </div>

              <div className="story-device-stack">
                <figure className="story-product story-product-kidus">
                  <img
                    src="/story-mobile/kidus-petros.png"
                    alt="Kidus Petros church website displayed on a mobile device"
                  />
                  <figcaption>
                    <span>04</span>
                    <strong>CMS &amp; gallery</strong>
                  </figcaption>
                </figure>

                <figure className="story-product story-product-pov">
                  <img
                    src="/projects/entrancemodel/app-learning.png"
                    alt="Entrance Model Android app displayed on a mobile device"
                  />
                  <figcaption>
                    <span>02</span>
                    <strong>Entrance Model</strong>
                  </figcaption>
                </figure>

                <figure className="story-product story-product-brije">
                  <img
                    src="/story-mobile/povet.png"
                    alt="POV.ET Ethiopian photography archive displayed on a mobile device"
                  />
                  <figcaption>
                    <span>03</span>
                    <strong>POV.ET archive</strong>
                  </figcaption>
                </figure>

                <figure className="story-product story-product-edge-right">
                  <img
                    src="/story-mobile/brije.png"
                    alt="Brije brand and creator marketplace displayed on a mobile device"
                  />
                  <figcaption>
                    <span>05</span>
                    <strong>Marketplace</strong>
                  </figcaption>
                </figure>

                <figure className="story-product story-product-uat story-product-featured">
                  <img
                    src="/projects/havanacademy/app-home.png"
                    alt="Havan Academy Android app displayed on a mobile device"
                  />
                  <figcaption>
                    <span>01</span>
                    <strong>Havan Academy</strong>
                  </figcaption>
                </figure>
              </div>
            </section>

            <footer className="story-footer">
              <div className="story-footer-rule">
                <span />
              </div>
              <div className="story-footer-copy">
                <p>
                  Design &amp; engineering for founders who care
                  <br />
                  about getting it right the first time.
                </p>
                <p className="story-url">
                  <strong>kinetsolutions.dev</strong>
                </p>
              </div>
            </footer>
          </div>
        </article>
      </main>
    </>
  );
};

export default Story;
