/**
 * LinksContentEditor.jsx
 *
 * Editor of the "links" content type of a card back slot. It reuses the LinksField of the profile.
 *
 * Form value : backgroundContents.{index}.data.links = [{ title, url }]
 *
 * Props:
 *  - index : position of the slot in backgroundContents
 */
import LinksField from "../../../../../components/dashboard/Field.Links";

// This component provides the form editor for a list of external links.
const LinksContentEditor = ({ index }) => {
  return (
    <LinksField
      name={`backgroundContents.${index}.data.links`}
      legend={`Links of section ${index + 1}`}
      optional={false}
    />
  );
};

export default LinksContentEditor;
