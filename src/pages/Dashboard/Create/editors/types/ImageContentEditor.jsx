/**
 * ImageContentEditor.jsx
 *
 * Editor of the "image" content type of a card back slot.
 *
 * Form value: backgroundContents.{index}.data = { file, url }
 *  - file  : the File the user just picked, or null
 *  - url   : address of an image that is already stored on the server (used when editing a saved profile; empty while creating)
 *
 * We use onFileAccept / onFileReject instead of onFileChange: after a refused file,
 * picking a valid one makes onFileChange fire a last time with an EMPTY list of accepted files, which would wrongly clear the form value.
 *
 * Image type/size limits come from constants/images.js. The upload widget blocks invalid files first, and the Zod schema checks them again.
 *
 * Props:
 *  - index : position of the slot in backgroundContents
 */
import {
  CloseButton,
  Field,
  FileUpload,
  Input,
  InputGroup,
} from "@chakra-ui/react";
import { useController, useFormContext } from "react-hook-form";
import { LuImageUp } from "react-icons/lu";
import FileUploadPreview from "../../../../../components/dashboard/FileUploadPreview";
import {
  DEFAULT_IMAGE_REJECT_MESSAGE,
  IMAGE_ACCEPT,
  IMAGE_REJECT_MESSAGES,
  MAX_IMAGE_BYTES,
  MAX_IMAGE_MB,
} from "../../../../../constants/images";

const ImageContentEditor = ({ index }) => {
  const name = `backgroundContents.${index}.data.file`;

  const { setError, clearErrors } = useFormContext();

  // field.value is the File (or null); field.onChange stores a new value AND marks the form as changed.
  const { field, fieldState } = useController({ name });

  // Called with the accepted files: the picked file, or an EMPTY array when the user clicks the X button.
  const handleFileAccept = (details) => {
    field.onChange(details.files[0] ?? null);

    // Any error shown before belongs to an older attempt.
    clearErrors(name);
  };

  // Called with the refused files and te reasons. A refused file never replaces the current image; we only tell the user why.
  const handleFileReject = (details) => {
    const rejectReason = details.files[0]?.errors?.[0];
    if (!rejectReason) return;

    setError(name, {
      type: "manual",
      message:
        IMAGE_REJECT_MESSAGES[rejectReason] ?? DEFAULT_IMAGE_REJECT_MESSAGE,
    });
  };

  return (
    <Field.Root invalid={fieldState.invalid}>
      <FileUpload.Root
        alignItems={"stretch"}
        gap={"1"}
        maxFiles={1}
        accept={IMAGE_ACCEPT}
        maxFileSize={MAX_IMAGE_BYTES}
        // The editor is created again when the content type or the layout changes,
        // so start the widget with the file that is still in the form.
        // (Only read when the widget is created.)
        defaultAcceptedFiles={field.value ? [field.value] : []}
        onFileAccept={handleFileAccept}
        onFileReject={handleFileReject}
      >
        <FileUpload.HiddenInput />
        <FileUpload.Label>Upload an Image</FileUpload.Label>
        <InputGroup
          startElement={<LuImageUp />}
          endElement={
            <FileUpload.ClearTrigger asChild>
              <CloseButton
                me={"-1"}
                size={"xs"}
                variant={"plain"}
                focusVisibleRing={"inside"}
                focusRingWidth={"2px"}
                pointerEvents={"auto"}
              />
            </FileUpload.ClearTrigger>
          }
        >
          <Input asChild>
            <FileUpload.Trigger>
              <FileUpload.FileText lineClamp={1} />
            </FileUpload.Trigger>
          </Input>
        </InputGroup>

        <FileUploadPreview deletable={false} />
      </FileUpload.Root>

      <Field.HelperText>
        PNG, JPG or WebP, up to {MAX_IMAGE_MB} MB.
      </Field.HelperText>
      <Field.ErrorText>{fieldState.error?.message}</Field.ErrorText>
    </Field.Root>
  );
};

export default ImageContentEditor;
