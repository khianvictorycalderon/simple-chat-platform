interface FeedbackProps {
    label: string;
    style: string;
}

export default function Feedback({
    label, style
}: FeedbackProps) {
  return (
    <div
        className={`w-full px-6 py-2 rounded-md text-center ${style}`}
    >
      {label}
    </div>
  );
}