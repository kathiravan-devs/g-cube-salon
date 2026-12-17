
import StatsBar from './StatsBar'
import "./our-story.css";

function OurStory() {
  return (
    <section className="our-story">
      <div className="story-image">
        <img
          src="./images/stylist/stylist-at-work.jpeg"
          alt="Gautham working at G Cube Salon"
        />
        <div className="story-image-caption">
          <span>THE FOUNDER</span>
          <h3>Gautham</h3>
        </div>
      </div>

      <div className="story-content">
        <div className="section-eyebrow">
          <span>OUR STORY</span>
          <div />
        </div>

        <h2>
          More Than Grooming.
          <br />
          <span>It's a Personal Touch.</span>
        </h2>

        <p>
          G Cube Salon was built with a simple vision:
          to make every person who walks through our doors
          feel confident, comfortable, and their best.
        </p>

        <p>
          I'm <strong>Gautham</strong>, the founder of
          G Cube Salon. For me, grooming is more than
          just a haircut. It's about understanding every
          individual's style, paying attention to the
          little details, and creating an experience
          worth coming back for.
        </p>

        <p>
          At G Cube Salon, we bring together quality
          products, personalized attention, and a
          welcoming atmosphere to make every visit special.
        </p>

        <StatsBar />

        <div className="story-quote">
          "Every style has a story. We're here to make yours."
        </div>
      </div>
    </section>
  );
}

export default OurStory;