import SpecializationDescription from "./spec-desc";

const EntanglementDescription = ({ intro = "", hidMet = "", physMet = "", esoStyle = "", intStyle = "" }) => {
  return (
    <SpecializationDescription
      intro={intro}
      ranks={[
        <>
          <p>Increase your {hidMet} score by 1.</p>
          <p>
            Choose a Style between {intStyle} and {esoStyle}, gain the first rank of this Style now.
          </p>
        </>,
        <>
          <p>Increase your {hidMet} score by 1.</p>
          <p>
            Gain your choice of either the first rank of a Specialization from the Style you chose in rank 1, or the
            first rank of the Style you didn't choose.
          </p>
        </>,
        <>
          <p>
            Increase your {hidMet} and {physMet} scores by 1.
          </p>
          <p>
            Gain the first rank of one Specialization. It can be from either {intStyle} or {esoStyle}, as long as you
            already have a rank in that Style.
          </p>
        </>,
      ]}
    />
  );
};

export default EntanglementDescription;
