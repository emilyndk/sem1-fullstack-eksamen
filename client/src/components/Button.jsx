// den beder om props værdier, men by default sætter vi variant til at være primary, size til default, disabled til false fordi de
// props SKAL have en værdi, så det er smart at sætte default værdier så man ik skal skrive dem hver gang med mindre jeg vill have
// noget andet end standarden
// className er også tom by default

// children er alt det der står som child inde i Button tagget, altså inputtet fx Rent {featuredFilm.price} kr.
// det gør også at man ikke kun må bruge tekst men også tekst med variabler
// alt hvad jeg skriver indenfor Button tagget bliver sendt in i Button som children og renderet inde i <button>{children}</button>

/* så når jeg bruger komponenten inde i fx HomePage så skriver jeg fx

<Button onClick={() => navigate(`/films/${featuredFilm.id}`)}>
  Rent {featuredFilm.price} kr.
</Button>

det er kun, fordi Rent {featuredFilm.price} kr. står inde mellem <Button> og </Button> at React automatisk
sender det som children ind i Button
*/

export default function Button({
  children,
  variant = "primary",
  size = "default",
  disabled = false,
  type = "button",
  onClick,
  className = "",
}) {
  const baseStyles =
    "flex items-center justify-center rounded-full font-black text-text-tertiary transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-action-primary hover:bg-neutral-100 disabled:bg-action-primary-disabled",
    secondary: "bg-neutral-100 hover:bg-action-primary disabled:opacity-40",
  };

  const sizes = {
    default: "px-12 py-3 text-button-default",
    small: "px-5 py-2 text-button-small",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}
