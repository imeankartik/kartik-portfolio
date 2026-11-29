export default function Process() {
  const steps = [
    {
      number: '01',
      title: 'Discovery & Brief',
      text: 'Understanding your product, audience, goals and vision.',
    },
    {
      number: '02',
      title: 'Concept & Storyboard',
      text: 'Building the visual direction and getting the story approved.',
    },
    {
      number: '03',
      title: 'Production & Motion',
      text: 'Bringing the storyboard to life with animation, sound and editing.',
    },
    {
      number: '04',
      title: 'Delivery & Launch',
      text: 'Final refinements and delivery in formats ready to publish.',
    },
  ];

  return (
    <section className="process">
      <p className="label">Process</p>

      <div className="process__grid">
        {steps.map((step) => (
          <div className="process__item" key={step.number}>
            <span className="process__number">{step.number}</span>
            <h3 className="process__title">{step.title}</h3>
            <p className="process__text">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}