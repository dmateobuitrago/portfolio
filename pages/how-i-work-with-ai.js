import Layout from "../components/layout/Layout";
import Divider from "../components/atoms/Divider";
import Typography from "../components/atoms/Typography";
import VideoWithCaption from "../components/project/VideoWithCaption";
import ImageWithCaption from "../components/project/ImageWithCaption";

const imgPath = "/static/images/";

function HowIWorkWithAI() {
  return (
    <Layout>
      <Typography type="title" dark bold>
        How I work with AI
      </Typography>
      <Typography type="body" dark>
        Last updated: December 2026
      </Typography>
      <Divider />
      <Typography type="body" dark>
        Internet is full of examples and use cases for AI. This is my
        personal view of I currently use this tools to optimise my process.
      </Typography>
      <Divider />
      <Typography type="body" dark bold>
        Optimising my day-to-day
      </Typography>
      <Typography type="body" dark>
        My AI assistant has context of all the projects that I'm working on.
        From customer insights, problem statements, data analysis, company
        goals to any project document. With all of this context, I leverage
        on AI to produce outputs to get quick alignment with the team, for
        example a product vision narrative or an interactive prototype.
      </Typography>
      <Divider />
      <ImageWithCaption
        image="me/claude.png"
        body="A sneak peak of my current setup"
      />
      <Divider />
      <Typography type="body" dark bold>
        Analysing user research
      </Typography>
      <Typography type="body" dark>
        Leveraging on a previously created research plan, clear hypothesis
        and goals, you can plug that into an AI agent, share interview
        transcripts and make sense of the sessions. Something that took days
        of work, you can do it in a single day.
      </Typography>
      <Divider />
      <Typography type="body" dark bold>
        Prototyping within the codebase
      </Typography>
      <Typography type="body" dark>
        This is about building almost-ready-to-ship prototypes, where I can
        see how would they work with real data and in the context of the
        product.
      </Typography>
      <Divider />
      <VideoWithCaption
        video="me/morning-afternoon-evening.mov"
        body="I quickly prototyped a shortcut to filter flights by Morning, Afternoon or Evening"
      />
      <Divider />
      <Typography type="body" dark bold>
        Shipping changes to production
      </Typography>
      <Typography type="body" dark>
        Before AI assistants came in, I was able to ship small color,
        spacing updates directly to production. Now, I can go one step
        further, things like updating deprecated components can get complex
        and now I can do it without engineering support.
      </Typography>
      <Divider />
      <ImageWithCaption
        image="me/contributions.gif"
        body="I've been continously contributing to production code"
      />
      <ImageWithCaption
        image="perk-trips/trip10.png"
        body='In the <a href="/perk-trips">Trips project</a>, I contributed with 14 PRs, from content changes, UI, interaction and navigation improvements.'
      />
      <Divider />
      <Typography type="body" dark bold>
        High-fi prototyping that lands into Figma specs
      </Typography>
      <Typography type="body" dark>
        The sweet spot that I’ve found as of December 2026: prototype
        heavily on the code-base, with real data and the code components, to
        get alignment. Once settled in a direction, delegate the spec
        creation to an agent to handover.
      </Typography>
      <Divider />
      <VideoWithCaption
        video="perk-trips/trip proto video.mov"
        body="A code-based prototype that explored interactions, different layouts and UI."
      />
      <ImageWithCaption
        image="perk-trips/trip09.png"
        body="A refined spec on Figma, to handover to engineers."
      />
    </Layout>
  );
}

export default HowIWorkWithAI;
