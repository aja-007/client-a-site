import { useState } from 'react';
import './App.css';

// Placeholder menu – replace these with the bakery's real items and prices.
const MENU_ITEMS = [
  {
    name: 'Sourdough Loaf',
    description: 'Slow-fermented for 24 hours with a crackling crust',
    price: '£5.50',
  },
  {
    name: 'Butter Croissant',
    description: 'Flaky, golden layers made with French butter',
    price: '£2.80',
  },
  {
    name: 'Cinnamon Roll',
    description: 'Soft swirl of cinnamon sugar with vanilla glaze',
    price: '£3.20',
  },
  {
    name: 'Seeded Rye',
    description: 'Dense rye loaf packed with sunflower and pumpkin seeds',
    price: '£5.00',
  },
  {
    name: 'Pain au Chocolat',
    description: 'Buttery pastry wrapped around dark chocolate',
    price: '£3.00',
  },
  {
    name: 'Lemon Drizzle Slice',
    description: 'Zesty sponge soaked in lemon syrup',
    price: '£3.50',
  },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY_FORM = { name: '', email: '', message: '' };

function validateField(field, rawValue) {
  const value = rawValue.trim();
  switch (field) {
    case 'name':
      return value ? '' : 'Please enter your name.';
    case 'email':
      if (!value) return 'Please enter your email address.';
      return EMAIL_PATTERN.test(value) ? '' : 'Please enter a valid email address.';
    case 'message':
      return value ? '' : 'Please enter a message.';
    default:
      return '';
  }
}

function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <h1>Rise &amp; Crumb</h1>
          <p className="tagline">Fresh bread, baked every morning</p>
        </div>
        <nav aria-label="Main">
          <ul className="nav-list">
            <li><a href="#menu">Menu</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Menu() {
  return (
    <section id="menu" className="section" aria-labelledby="menu-heading">
      <div className="container">
        <h2 id="menu-heading">Menu</h2>
        <ul className="menu-grid">
          {MENU_ITEMS.map((item) => (
            <li key={item.name} className="menu-item">
              <div className="menu-item-top">
                <h3>{item.name}</h3>
                <span className="price">{item.price}</span>
              </div>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section section-alt" aria-labelledby="about-heading">
      <div className="container narrow">
        <h2 id="about-heading">About</h2>
        <p>
          Rise &amp; Crumb is a small neighbourhood bakery where everything is
          mixed, shaped and baked by hand. We start before sunrise so every
          loaf and pastry on the counter is fresh that morning.
        </p>
        <h3>Opening hours</h3>
        <ul className="hours">
          <li>Tuesday – Sunday: 7am – 3pm</li>
          <li>Monday: Closed</li>
        </ul>
      </div>
    </section>
  );
}

function ContactForm() {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setSubmitted(false);
    if (errors[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = {};
    Object.keys(EMPTY_FORM).forEach((field) => {
      const error = validateField(field, values[field]);
      if (error) newErrors[field] = error;
    });
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    // TODO: connect email sending here (e.g. POST the trimmed values to the
    // client-a-api). For now nothing is sent anywhere.
    setValues(EMPTY_FORM);
    setSubmitted(true);
  }

  function renderField(field, label, type) {
    const id = `contact-${field}`;
    const errorId = `${id}-error`;
    const error = errors[field];
    const props = {
      id,
      name: field,
      value: values[field],
      onChange: handleChange,
      'aria-invalid': error ? 'true' : undefined,
      'aria-describedby': error ? errorId : undefined,
    };
    return (
      <div className="field">
        <label htmlFor={id}>{label}</label>
        {type === 'textarea' ? (
          <textarea rows={5} {...props} />
        ) : (
          <input type={type} {...props} />
        )}
        {error && (
          <p id={errorId} className="field-error">
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      {renderField('name', 'Name', 'text')}
      {renderField('email', 'Email', 'email')}
      {renderField('message', 'Message', 'textarea')}
      <button type="submit">Send</button>
      <div role="status" className="form-status">
        {submitted && (
          <p className="thanks">
            Thanks, we'll get back to you within one business day.
          </p>
        )}
      </div>
    </form>
  );
}

function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container narrow">
        <h2 id="contact-heading">Contact</h2>
        <ContactForm />
      </div>
    </section>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Menu />
        <About />
        <Contact />
      </main>
    </>
  );
}

export default App;
