interface HeaderProps {
  title: string;
  lead: string;
  backgroundImage?: string;
}

export function Header({ title, lead, backgroundImage }: HeaderProps) {
  return (
    <header 
      className="bg-hero mb-3 mt-4"
      style={
          backgroundImage
            ? {
                backgroundImage: `url(${backgroundImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }
            : undefined
        }
      >
      <div className="container h-100">
        <div className="row h-100 align-items-center">
          <div className="col-lg-12">
            <h1 className="hero-title">{title}</h1>
          </div>
        </div>
      </div>
    </header>
  );
}
