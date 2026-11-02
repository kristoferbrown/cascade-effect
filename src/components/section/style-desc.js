import SpecializationDescription from "./spec-desc";

const StyleDescription = ({ intro, styleName, associatedAction, rank1Bonus }) => {
  return (
    <SpecializationDescription
      intro={intro}
      ranks={[
        <>
          {rank1Bonus ? <p>{rank1Bonus}</p> : null}
          {associatedAction ? <p>You gain a bonus to equal to your rank in this Style to {associatedAction}</p> : null}
          <p>Gain the first rank of a Specialization within the {styleName} style.</p>
        </>,
        <p>Gain the first rank of a Specialization within the {styleName} style.</p>,
        <p>
          Gain the first rank of a Specialization within the {styleName} style. Additionally, you may now spend
          experience points to buy the first rank of any Specialization in this Style.
        </p>,
      ]}
    />
  );
};

export default StyleDescription;
