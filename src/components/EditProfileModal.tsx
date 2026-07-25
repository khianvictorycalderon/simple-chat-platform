import { useState } from "react";
import { doc, deleteDoc } from "firebase/firestore";
import { EmailAuthProvider, reauthenticateWithCredential, deleteUser } from "firebase/auth";
import InputLabel from "./InputLabel";
import InputSubmit from "./InputSubmit";
import Feedback from "./Feedback";
import { auth, db } from "../config/firebase";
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

  // Account deletion
  const [isConfirmingDelete, setIsConfirmingDelete] = useState<boolean>(false);
  const [deletePassword, setDeletePassword] = useState<string>("");
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [deleteButtonLabel, setDeleteButtonLabel] = useState<string>("Permanently delete account");
  const [deleteFeedback, setDeleteFeedback] = useState<FeedbackProps>({ label: "", style: "" });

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

  const handleDeleteAccount = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setIsDeleting(true);
    setDeleteButtonLabel("Deleting...");
    setDeleteFeedback({ label: "", style: "" });

    try {

      const user = auth.currentUser;
      if (!user || !user.email) throw new Error("No authenticated user found.");

      // Deleting the auth account requires a recent login, so re-verify the password first.
      const credential = EmailAuthProvider.credential(user.email, deletePassword);
      await reauthenticateWithCredential(user, credential);

      // Remove the profile document only. Chats and messages the user sent
      // are intentionally left in place so conversation history survives.
      await deleteDoc(doc(db, "users", user.uid));

      // Finally, remove the authentication account itself. This signs the
      // user out and the app will redirect to the public pages automatically.
      await deleteUser(user);

    } catch (e: any) {

      console.error(`Firebase error: ${String(e.message) || String(e)}`);
      setDeleteFeedback({
        label: String(e.message),
        style: "bg-red-800/40 border border-red-600 text-red-200"
      });
      setIsDeleting(false);
      setDeleteButtonLabel("Permanently delete account");
    }
  };

  return (
    <div
      className="
        fixed inset-0 z-100
        bg-neutral-950/70
        flex items-center justify-center
        px-4 py-8
        overflow-y-auto
      "
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          bg-neutral-900 border-2 border-red-700
          px-8 py-6 text-white rounded-lg shadow
          w-full max-w-md my-auto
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

        {/* Danger zone */}
        <div className="mt-8 pt-5 border-t border-red-900/60">
          <h3 className="text-red-500 font-bold text-sm uppercase tracking-wide">Danger zone</h3>

          {!isConfirmingDelete ? (
            <>
              <p className="text-neutral-400 text-sm mt-2">
                Deleting your account removes your profile. Messages you've already sent will
                still be visible to the people you sent them to.
              </p>
              <button
                type="button"
                onClick={() => setIsConfirmingDelete(true)}
                className="
                  cursor-pointer mt-3 w-full px-6 py-2
                  bg-transparent border border-red-700 text-red-500
                  hover:bg-red-900/40
                  transition duration-300 rounded
                "
              >
                Delete my account
              </button>
            </>
          ) : (
            <form onSubmit={handleDeleteAccount} className="mt-3 flex flex-col gap-3">
              <p className="text-neutral-300 text-sm">
                This can't be undone. Enter your password to confirm.
              </p>

              <InputLabel
                label="Password"
                type="password"
                value={deletePassword}
                setValue={setDeletePassword}
                disabled={isDeleting}
                required
              />

              {deleteFeedback.label && (
                <Feedback label={deleteFeedback.label} style={deleteFeedback.style} />
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsConfirmingDelete(false);
                    setDeletePassword("");
                    setDeleteFeedback({ label: "", style: "" });
                  }}
                  disabled={isDeleting}
                  className="
                    cursor-pointer w-full px-6 py-2
                    bg-transparent border border-neutral-700
                    hover:bg-neutral-800
                    transition duration-300 rounded
                    disabled:cursor-not-allowed disabled:text-neutral-400
                  "
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isDeleting || !deletePassword}
                  className="
                    cursor-pointer w-full px-6 py-2
                    bg-red-700 hover:bg-red-600 text-white
                    transition duration-300 rounded
                    disabled:cursor-not-allowed disabled:bg-red-900/60 disabled:text-neutral-400
                  "
                >
                  {deleteButtonLabel}
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
