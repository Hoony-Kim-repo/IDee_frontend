/**
 * TextContentEditor.jsx
 *
 * Editor of the "text" content type of a card back slot.
 *
 * Form value: backgroundContents.{index}.data.text (string)
 *
 * The length is limited three ways:
 *  - maxLength on the textarea (the user cannot type or paste more)
 *  - a live counter ("12/300") on the same line as the hint
 *  - the Zod schema (safety net, because HTML attributes can be bypassed)
 *
 * Props:
 *  - index : position of the slot in backgroundContents
 */
import { Field, Span, Textarea } from "@chakra-ui/react";
import { get, useFormContext, useWatch } from "react-hook-form";
import { MAX_TEXT_CONTENT_LENGTH } from "../../../../../constants/backgroundContent";

// This component provides the form editor for plain text content.
const TextContentEditor = ({ index }) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const name = `backgroundContents.${index}.data.text`;

  // useWatch re-renders only this component when the text changes (inside <FormProvider> no 'control' argument is needed).
  const text = useWatch({ name });

  // Errors of nested values, e.g. errors.backgroundContents[0].data.text
  const error = get(errors, name);

  return (
    <Field.Root invalid={!!error}>
      <Textarea
        {...register(name)}
        aria-label={`Text content ${index + 1}`}
        maxLength={MAX_TEXT_CONTENT_LENGTH}
        rows={5}
        placeholder="Write something..."
        borderRadius={"lg"}
      />

      <Field.HelperText
        display={"flex"}
        justifyContent={"space-between"}
        w={"100%"}
        fontVariantNumeric={"tabular-nums"}
      >
        <Span>Line breaks are kept.</Span>
        <Span>
          {(text ?? "").length} / {MAX_TEXT_CONTENT_LENGTH}
        </Span>
      </Field.HelperText>

      <Field.ErrorText>{error?.message}</Field.ErrorText>
    </Field.Root>
  );
};

export default TextContentEditor;
