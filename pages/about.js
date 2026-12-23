import Layout from "../components/layout/Layout";
import Divider from "../components/atoms/Divider";
import Typography from "../components/atoms/Typography";
import YearsSince, {
  DIGITAL_START,
  PRODUCT_DESIGN_START,
} from "../components/atoms/YearsSince";

const imgPath = "/static/images/";

function About() {
  return (
    <Layout>
      <img src={imgPath + "me/Portrait.png"} width={160} />
      <Divider size="small" />
      <Typography type="title" dark bold>
        I'm Mateo
      </Typography>
      <Typography type="body" dark>
        I've been working <YearsSince date={DIGITAL_START} unit=" years" /> in
        digital experiences, and about{" "}
        <YearsSince date={PRODUCT_DESIGN_START} /> as a Product
        Designer. My biggest experiences have been in the Business Travel
        Industry, with TravelPerk, and a Spanish peer-to-peer payment app
        called Verse.
      </Typography>
      <Divider />
      <Typography type="subtitle" dark bold>
        I like Product Design
      </Typography>
      <Typography type="body" dark>
        I really value knowing that my work is making an impact, that
        someone is using whatever I designed, that I'm maybe helping someone
        fill a form faster. Also is good to know your work is actually
        helping a company grow.
      </Typography>
      <Divider />
      <Typography type="subtitle" dark bold>
        I like UI
      </Typography>
      <Typography type="body" dark>
        I come from a Graphic Design background, so I do my best to create
        visually appealing products. Also, I'm kind of a frustrated
        developer, so I like to mess a bit with code and help engineers to
        move paddings here and there. I coded this portfolio that you're
        reading.
      </Typography>
      <Divider />
      <Typography type="subtitle" dark bold>
        I like being part of a team
      </Typography>
      <Typography type="body" dark>
        We are human beings, we like to be part of something. I enjoy
        collaborating with talented, but more importantly nice people. I'll
        be nice too, if I can help you, I will.
      </Typography>
      <Divider />
    </Layout>
  );
}

export default About;
