import { useState } from "react";
import InputLabel from "./InputLabel";
import InputSubmit from "./InputSubmit";
import Feedback from "./Feedback";
import type { UserProfile } from "../types";

interface EditProfileModalProps {
  profile: UserProfile;
  onClose: () => void;
  onSave: (updates: { firstName: string; lastName: string }) => Promise<void>;
}

interface FeedbackProps {
  label: string;
  style: string;
}

export default function EditProfileModal({ profile, onClose, onSave }: EditProfileModalProps) {

  const [firstName, setFirstName] = useState<string>(profile.firstName);
  const [lastName, setLastName] = useState<string>(profile.lastName);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveButtonLabel, setSaveButtonLabel] = useState<string>("Save changes");
  const [feedback, setFeedback] = useState<FeedbackProps>({ label: "", style: "" });

  const handleSave = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveButtonLabel("Saving...");

    try {

      await onSave({ firstName: firstName.trim(), lastName: lastName.trim() });
      onClose();

    } catch (e: any) {

      console.error(`Firebase error: ${String(e.message) || String(e)}`);
      setFeedback({
        label: String(e.message),
        style: "bg-red-800/40 border border-red-600 text-red-200"
      });

    } finally {
      setIsSaving(false);
      setSaveButtonLabel("Save changes");
    }
  };

  return (
    <div
      className="
        fixed inset-0 z-100
        bg-neutral-950/70
        flex items-center justify-center
        px-4
      "
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          bg-neutral-900 border-2 border-red-700
          px-8 py-6 text-white rounded-lg shadow
          w-full max-w-md
        "
      >
        <h2 className="text-2xl font-bold text-center">
          Edit your <span className="text-red-500">Profile</span>
        </h2>

        <form onSubmit={handleSave} className="mt-6 flex flex-col gap-4">

          <InputLabel
            label="First Name"
            type="text"
            value={firstName}
            setValue={setFirstName}
            disabled={isSaving}
            required
          />

          <InputLabel
            label="Last Name"
            type="text"
            value={lastName}
            setValue={setLastName}
            disabled={isSaving}
            required
          />

          <div className="flex flex-col gap-2">
            <label>Email:</label>
            <div
              className="
                bg-neutral-800/80 rounded-md p-2
                border border-neutral-700 text-neutral-400
                cursor-not-allowed
              "
            >
              {profile.email}
            </div>
          </div>

          {feedback.label && (
            <Feedback label={feedback.label} style={feedback.style} />
          )}

          <div className="flex gap-3 mt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="
                cursor-pointer w-full px-6 py-2
                bg-transparent border border-red-700
                hover:bg-red-900/40
                transition duration-300 rounded
                disabled:cursor-not-allowed disabled:text-neutral-400
              "
            >
              Cancel
            </button>
            <InputSubmit label={saveButtonLabel} disabled={isSaving} />
          </div>

        </form>
      </div>
    </div>
  );
}
