// import { useContext } from "react";
// import { RulebookContext } from "../context/rulebookContext";
import Break from "../components/break/break";
import ChapterIntroSpread from "../components/chapter-intro-spread/chapter-intro-spread";
import Section from "../components/section/section";
// import Crosslink from "../components/crosslink/crosslink";
// import Pair from "../components/metabolism/pair";
// import Metabolism from "../components/metabolism/metabolism";

function ChapterExperience() {
  // const { topicMap } = useContext(RulebookContext);
  // const linkMap = topicMap.current;

  return (
    <Section
      coordinates={"6"}
      header="Experience"
      introContent={
        <ChapterIntroSpread
          chapterNumber={6}
          title="Experience"
          leftPageContent={
            <>
              <h2>Entanglements</h2>
              <p>
                The Physical Metabolisms you start the game with only improve slowly with great effort. They're likely
                to see only minor growth over the long term. Conversely, your Hidden Metabolisms may all start low but
                they will grow quickly as you learn to more deeply connect your physical and hidden bodies.
              </p>
              <p>
                These improvements come from the Experience you earn during your adventures. Experience points you earn
                are used to buy ranks in the nine Entanglements and the Styles and Specializations contained within
                them.
              </p>
              <p>
                Entanglements represent a permanent connection between your physical and hidden bodies that you have
                learned to sustain naturally. Controlling these connections allows you to utilize preternatural
                abilities beyond the normal range of the human body. This can increase your Metabolism scores and grant
                access to Specializations that further customize and improve the abilities related to each Entanglement.
              </p>
            </>
          }
          rightPageContent={
            <>
              <h2>Cascade Events</h2>
              <p>
                A cascade event is a temporary, often overtly supernatural, effect you can learn to induce through your
                experience. By transferring information from the hidden body into the thermodynamically separate
                physical space, entropy is locally reversed and free energy is created. By controlling this process, one
                can evoke influence inside or outside the body and create action at a distance.
              </p>
              <p>
                There is a single cascade event associated with each Entanglement. Each Entanglement contains
                Specializations that improve the potency of its signature cascade event.
              </p>
              <p>
                Inducing a cascade event is an exhale action that involves a specific Challenge. Each has a specific set
                of Goals that allows you to customize their effects based on how you spend and apply metabolism points.
              </p>
            </>
          }
        ></ChapterIntroSpread>
      }
    >
      <Section header="Using Entanglements">
        <p>
          There are 9 Entanglements, one for each possible Metabolism pairing. Each is associated with one inhale
          action, one exhale action or reaction, and one cascade event. The Entanglement is focused on improving and
          customizing these actions, as well as providing unique abilities related to them.
        </p>
        <p>
          Each Entanglement has 3 ranks you can acquire. These ranks permanently increase one of Metabolisms in the
          Entanglement's pair. These ranks also grant access to two Styles, one intuitive that improves the method of
          problem solving that comes naturally to this Metabolisms pairing, the other is esoteric and allows you to
          induce the supernatural cascade event that this pairing makes possible. Each Style contains within it several
          Specializations that allow you to further refine its capabilities.
        </p>
        <Section header="Styles">
          <p>
            Each Style is composed of 3 ranks you can acquire. These ranks grant a bonus to an associated action and
            grant you access to your choice of several Specializations. The intuitive Style contains several
            Specializations that focus on boosting your natural abilities beyond human limits. The Esoteric Style grants
            overtly supernatural capabilities and ways to improve and customize cascade events.
          </p>
          <p>
            For example, the Entanglement of Flight + Self contains the intuitive style Tough which has Specializations
            that improve your physical durability. Your rank in Tough is applied as an bonus when allocating metabolism
            points to the Unarmed Defense reaction. This Entanglement also contains the esoteric style Abjuration which
            has Specializations that let you make defensive shields using the Ward cascade event, the rank in this style
            is added as a bonus to the amount allocated when inducing this event. These two styles have a similar goal,
            defense, but differ in how to approach this goal.
          </p>
        </Section>
        <Section header="Specializations">
          <p>
            Each Specialization is also composed of 3 ranks. Each one has unique permanent benefits related to the core
            theme of its parent Style. The number of Specializations you can have ranks in is limited. You can only buy
            ranks in Specializations that have been granted to you a rank in its parent Style and Entanglement.
          </p>
        </Section>
        <Section header="Buying Ranks">
          <p>
            After each session, the GM will give each player at 1 or more experience points. More experience points are
            given for longer, more dramatic, or more entertaining sessions, or if the characters attain goals, reach
            milestones, or learn lessons. Experience points are spent to buy ranks in Entanglements, Styles and
            Specializations.
          </p>
          <p>
            Buying any rank in a Specialization costs 1 experience point. Buying a rank in a Style costs the same number
            as the rank, so they cost 1, 2, or 3 points. Buying a rank in an Entanglement costs double the rank, so they
            cost 2, 4, or 6 points.
          </p>
          <p>
            You can buy ranks in any combination of Entanglements you wish. However, Styles and Specializations are
            unavailable until the description of and Entanglement grants you access to them.
          </p>
          <p>
            When you buy a rank in an Entanglement, its description may grant you a rank in one of its associated Styles
            or Specializations. This rank is free and does not cost any additional experience points. Once you have a
            rank in a Style or Specialization, it is unlocked and further ranks can be purchased with experience.
            Similarly, a Style rank description may give you a rank in a Specialization and this rank does not cost any
            additional experience. The final rank of each Style also unlocks the remaining Specializations within it for
            purchase. You can only buy ranks in Styles or Specializations that you have been given the first rank of, or
            that have been unlocked by acquiring the final rank of their parent Style.
          </p>
          <p>
            When you gain a free rank in a Specialization, you can choose and gain this rank in the Specialization
            immediately, or at any later time.
          </p>
        </Section>

        <Section header="Metabolism Growth">
          <p>As you buy Entanglement ranks, your Metabolism scores will permanently increase.</p>
          <p>
            Every rank of each Entanglement increases the associated Hidden Metabolism score. Improving the physical
            body is more difficult, Physical Metabolism scores only increase by acquiring the final rank of an
            Entanglements associated with it.
          </p>
        </Section>
      </Section>

      <Break />

      <Section header="Using Cascade Events">
        <p>
          The first rank you acquire in any esoteric Style allows you to induce the cascade event associated with it.
        </p>
        <p>
          Cascade events are a special class of action used to create temporary overtly supernatural effects. They are
          typically done as exhale actions and the description of each event indicates the parameters of the Challenge
          required to induce it and the Goals any Progress can be applied to. When induced, an event typically creates
          some small effect even if no Progress is invested in it.
        </p>
        <p>
          You cannot induce a cascade event that has a Challenge requiring a Metabolism that is injured or dissociated.
        </p>
        <p>
          The physical appearance of inducing a cascade event is up to you, however unless the event specifies
          otherwise, it is not subtle. Someone witnessing you induce the event can see that the event occurred and that
          it was caused by you.
        </p>
        <Section header="Event Goals">
          <p>
            The amount of Progress needed to induce an event, and the strength of the event, are described its Goals.
            Unlike standard Challenges, the Goals of cascade events are limited by your ability. You cannot spend more
            Progress on any Goal than your rank in the Style, or double this rank if you used the Prime action to
            Prepare it.The description of each event explains what effects each Goal will have per point of Progress you
            apply to it.
          </p>
        </Section>
        <Section header="Improving Events">
          <p>
            There is one event for each Entanglement, but the description there is the most basic and crude version of
            the event. Each Entanglement will also have an esoteric Style that is full of specializations that allow you
            to improve or customize the event. They can add new Goals, improve existing ones, or add new capabilities
            entirely.
          </p>
        </Section>
      </Section>
    </Section>
  );
}

export default ChapterExperience;
