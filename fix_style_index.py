from pathlib import Path

# Fix index.html by removing duplicate <!DOCTYPE html> injection and appending final page content.
index_path = Path('index.html')
index_text = index_path.read_text(encoding='utf-8')
first_doctype = index_text.find('<!DOCTYPE html>')
second_doctype = index_text.find('<!DOCTYPE html>', first_doctype + 1)
if second_doctype != -1:
    index_text = index_text[:second_doctype]
index_text = index_text.replace('href="css/style.css"', 'href="style.css"', 1)
index_text = index_text.replace(
    '<button class="nav__burger" id="burger" aria-label="Menu">',
    '<button class="nav__burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="mobileMenu">',
    1
)
final_tail = """
        </p>
        <p class=\"about__para\">
          We combine strategy, AI training, and automation design so your technology works exactly the way your team and customers expect. Every system is custom-built with your brand voice and customer journey in mind.
        </p>
        <p class=\"about__para\">
          From chatbot automation to WhatsApp sales funnels and booking workflows, we remove manual work and keep your business running smoothly across every channel.
        </p>

        <div class=\"about__values\">
          <div class=\"about__value\">Fast delivery window: 5–14 days</div>
          <div class=\"about__value\">24/7 support from launch</div>
          <div class=\"about__value\">Business-first automation design</div>
          <div class=\"about__value\">Local expertise, global reach</div>
        </div>
      </div>
    </div>
  </section>

  <!-- ══════════════════════════════════════════
       FAQ
  ══════════════════════════════════════════ -->
  <section class=\"section faq\" id=\"faq\">
    <div class=\"container\">
      <div class=\"section__head\" data-reveal>
        <span class=\"section__label\">FAQ</span>
        <h2 class=\"section__title\">Frequently Asked Questions <span class=\"gold-text\">Answered</span></h2>
      </div>

      <div class=\"faq__list\">
        <div class=\"faq__item\" data-reveal data-delay=\"0\">
          <button class=\"faq__q\" type=\"button\" aria-expanded=\"false\">How long does setup usually take?</button>
          <div class=\"faq__a\"><p>Most projects launch within 5–14 days. The exact timeline depends on the scope, the number of channels, and your existing business information.</p></div>
        </div>
        <div class=\"faq__item\" data-reveal data-delay=\"100\">
          <button class=\"faq__q\" type=\"button\" aria-expanded=\"false\">Can I use AI on both my website and WhatsApp?</button>
          <div class=\"faq__a\"><p>Yes. We build multi-channel AI systems that operate on your website, WhatsApp, and other customer touchpoints simultaneously.</p></div>
        </div>
        <div class=\"faq__item\" data-reveal data-delay=\"200\">
          <button class=\"faq__q\" type=\"button\" aria-expanded=\"false\">Do you integrate with my existing CRM?</button>
          <div class=\"faq__a\"><p>Absolutely. We integrate with popular tools like Airtable, Notion, Google Calendar, and many CRMs so the automation fits your workflow.</p></div>
        </div>
      </div>
    </div>
  </section>

  <!-- ══════════════════════════════════════════
       CONTACT
  ══════════════════════════════════════════ -->
  <section class=\"section contact\" id=\"contact\">
    <div class=\"container contact__inner\">
      <div class=\"contact__content\" data-reveal>
        <span class=\"section__label\">Let's Talk</span>
        <h2 class=\"section__title\">Ready to automate your business?</h2>
        <p class=\"contact__sub\">Book a free call or send a message and we’ll share a custom automation plan tailored to your business goals.</p>

        <div class=\"contact__methods\">
          <a class=\"contact__method contact__method--gold\" href=\"mailto:hello@texzara.com\">hello@texzara.com</a>
          <a class=\"contact__method\" href=\"tel:+260123456789\">+260 12 345 6789</a>
          <a class=\"contact__method\" href=\"https://wa.me/260123456789\" target=\"_blank\" rel=\"noreferrer noopener\">WhatsApp Chat</a>
        </div>
      </div>

      <form class=\"contact__form\" data-reveal data-delay=\"150\" action=\"#\" method=\"post\">
        <div class=\"form__group\">
          <label class=\"form__label\" for=\"name\">Full name</label>
          <input class=\"form__input\" type=\"text\" id=\"name\" name=\"name\" placeholder=\"Your name\" required>
        </div>
        <div class=\"form__group\">
          <label class=\"form__label\" for=\"business\">Business name</label>
          <input class=\"form__input\" type=\"text\" id=\"business\" name=\"business\" placeholder=\"Company or brand\" required>
        </div>
        <div class=\"form__group\">
          <label class=\"form__label\" for=\"email\">Email address</label>
          <input class=\"form__input\" type=\"email\" id=\"email\" name=\"email\" placeholder=\"you@example.com\" required>
        </div>
        <div class=\"form__group\">
          <label class=\"form__label\" for=\"message\">How can we help?</label>
          <textarea class=\"form__input form__textarea\" id=\"message\" name=\"message\" placeholder=\"Tell us about your project\"></textarea>
        </div>
        <button class=\"btn btn--gold form__submit\" type=\"submit\">Send Message</button>
        <p class=\"form__note\">We’ll reply within one business day and help you choose the best package.</p>
      </form>
    </div>
  </section>

  <footer class=\"footer\">
    <div class=\"container footer__inner\">
      <div>
        <a href=\"#home\" class=\"footer__logo\">TEXZARA</a>
        <p class=\"footer__tagline\">AI automation systems for ambitious businesses in Zambia and beyond.</p>
        <div class=\"footer__socials\">
          <a class=\"footer__social\" href=\"https://www.linkedin.com\" target=\"_blank\" rel=\"noreferrer noopener\">in</a>
          <a class=\"footer__social\" href=\"https://www.facebook.com\" target=\"_blank\" rel=\"noreferrer noopener\">f</a>
          <a class=\"footer__social\" href=\"https://www.instagram.com\" target=\"_blank\" rel=\"noreferrer noopener\">ig</a>
        </div>
      </div>

      <div class=\"footer__links\">
        <div class=\"footer__col\">
          <div class=\"footer__col-title\">Services</div>
          <a href=\"#services\">AI Support</a>
          <a href=\"#services\">Lead Capture</a>
          <a href=\"#services\">Booking Systems</a>
        </div>
        <div class=\"footer__col\">
          <div class=\"footer__col-title\">Company</div>
          <a href=\"#about\">About</a>
          <a href=\"#contact\">Contact</a>
          <a href=\"#faq\">FAQ</a>
        </div>
        <div class=\"footer__col\">
          <div class=\"footer__col-title\">Legal</div>
          <span>Privacy</span>
          <span>Terms</span>
        </div>
      </div>
    </div>
    <div class=\"container footer__bottom\">
      <div class=\"footer__bottom-inner\">© 2026 Texzara. All rights reserved.</div>
    </div>
  </footer>

  <a class=\"whatsapp-float\" href=\"https://wa.me/260123456789\" target=\"_blank\" rel=\"noreferrer noopener\" aria-label=\"Chat on WhatsApp\">
    <svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.1-.472-.149-.672.15-.198.297-.768.967-.942 1.166-.173.198-.347.223-.644.075-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.654-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.173.198-.298.298-.497.1-.198.05-.372-.025-.521-.075-.149-.672-1.612-.92-2.21-.242-.579-.487-.5-.672-.51-.173-.006-.372-.007-.571-.007-.198 0-.52.075-.792.372-.273.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.881 1.213 3.079.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.413-.074-.122-.272-.198-.57-.347z\"/></svg>
  </a>

  <button class=\"scroll-top\" id=\"scrollTop\" type=\"button\" aria-label=\"Scroll to top\">↑</button>
  <script src=\"script.js\" defer></script>
</body>
</html>
"""
index_text = index_text.rstrip() + final_tail
index_path.write_text(index_text, encoding='utf-8')

# Fix style.css by truncating duplicate content after the first full stylesheet finish.
style_path = Path('style.css')
style_text = style_path.read_text(encoding='utf-8')
marker = '\n@media (max-width: 480px) {\n  .hero__headline { font-size: 32px; }\n  .footer__links { grid-template-columns: 1fr; }\n  .contact__form { padding: 28px 20px; }\n  .hero__actions { flex-direction: column; align-items: center; }\n  .hero__actions .btn { width: 100%; justify-content: center; }\n}\n'
pos = style_text.find(marker)
if pos != -1:
    end_pos = style_text.find('\n.container {', pos + len(marker))
    if end_pos != -1:
        style_text = style_text[:end_pos]
style_path.write_text(style_text, encoding='utf-8')

print('FIX_COMPLETE')
