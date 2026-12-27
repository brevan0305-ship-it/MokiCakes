export default function CakePlaceholder() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 400"
      className="w-full text-berry"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M165 275q4 49-41 56h112q-45-7-41-56" className="fill-cream" />
      <ellipse cx="180" cy="254" rx="137" ry="25" className="fill-cream" />
      <path d="M72 163v79c0 32 216 32 216 0v-79Z" className="fill-cream" />
      <path d="M72 179q24 55 54 10 54 67 108 0 30 45 54-10" />
      <path d="M72 190q24 55 54 10 54 67 108 0 30 45 54-10" />
      <ellipse cx="180" cy="163" rx="108" ry="25" className="fill-cream" />
      {Array.from({ length: 15 }, (_, i) => (
        <circle key={i} cx={75 + i * 15} cy={239 - 0.0014 * (i * 15 - 105) ** 2} r="7.5" className="fill-petal" />
      ))}
      <path d="M156 133q5-30 34-51 10 23 10 51" />
      <circle cx="155" cy="141" r="15" fill="currentColor" />
      <circle cx="201" cy="144" r="15" fill="currentColor" />
      <path d="M147 139q1-5 6-6m40 9q1-5 6-6" className="stroke-cream" />
      <path d="M85 83q0 18 13 18-13 0-13 18 0-18-13-18 13 0 13-18Zm193 20v20m-9-10h18M118 60v12m-6-6h12" />
    </svg>
  );
}
