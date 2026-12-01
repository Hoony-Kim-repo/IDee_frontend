/**
 * Field.ProfilePicture.jsx
 *
 * Optional profile picture upload of the create/edit profile form.
 *
 * The picture is not an <input> registered with register(), so it is written into the form with setValue():
 *  - a File when the user picks an image
 *  - null when there is no picture (nothing picked, or the user removed it)
 *
 * We use onFileAccept / onFileReject instead of onFileChange: after a refused file, picking a valid one makes onFileChange fire
 * a last time with an EMPTY list of accepted files, which would wrongly clear the form value.
 *
 * File type/size limits come from src/constants/profilePicture.js.
 * The upload widget blocks invalid files first, and the Zod schema checks them again.
 */
import { Badge, Button, Field, FileUpload } from "@chakra-ui/react";
import { useFormContext } from "react-hook-form";
import { LuFileImage } from "react-icons/lu";
import {
  DEFAULT_IMAGE_REJECT_MESSAGE,
  IMAGE_ACCEPT,
  IMAGE_REJECT_MESSAGES,
  MAX_IMAGE_BYTES,
  MAX_IMAGE_MB,
} from "../../constants/images";
import FileUploadPreview from "./FileUploadPreview";

const ProfilePictureField = () => {
  const {
    setValue,
    setError,
    clearErrors,
    formState: { errors },
  } = useFormContext();

  // Called with the accepted files: the picked file, or an EMPTY array when the user removes the picture with the X button on the preview.
  const handleFileAccept = (details) => {
    // null (not undefined) means "no picture", the same as the default value.
    // shouldDirty: "Do this later" asks for confirmation (setValue does not mark the form as changed by default).
    setValue("profilePicture", details.files[0] ?? null, { shouldDirty: true });

    // Any error shown before belongs to an older attempt.
    clearErrors("profilePicture");
  };

  // Called with the refused files and the reasons. A refused file never replaces the current picture; we only tell the user why
  const handleFileReject = (details) => {
    const rejectReason = details.files[0]?.errors?.[0];
    if (!rejectReason) return;

    setError("profilePicture", {
      type: "manual",
      message:
        IMAGE_REJECT_MESSAGES[rejectReason] ?? DEFAULT_IMAGE_REJECT_MESSAGE,
    });
  };

  return (
    <Field.Root invalid={!!errors.profilePicture}>
      <Field.Label>
        Profile Picture{" "}
        <Field.RequiredIndicator
          fallback={
            <Badge size={"xs"} variant={"surface"}>
              Optional
            </Badge>
          }
        />
      </Field.Label>

      <FileUpload.Root
        accept={IMAGE_ACCEPT}
        maxFileSize={MAX_IMAGE_BYTES}
        maxFiles={1}
        onFileAccept={handleFileAccept}
        onFileReject={handleFileReject}
      >
        <FileUpload.HiddenInput />
        <FileUpload.Trigger asChild>
          <Button variant="solid" borderRadius="lg">
            <LuFileImage /> Upload Profile Picture
          </Button>
        </FileUpload.Trigger>
        <FileUploadPreview />
      </FileUpload.Root>

      <Field.HelperText>
        PNG, JPG or WebP, up to {MAX_IMAGE_MB} MB.
      </Field.HelperText>
      <Field.ErrorText>{errors.profilePicture?.message}</Field.ErrorText>
    </Field.Root>
  );
};

export default ProfilePictureField;
