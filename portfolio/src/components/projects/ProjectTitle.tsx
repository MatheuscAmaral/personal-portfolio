const ProjectTitle = ({ title }: { title: string }) => {
  const [first, ...rest] = title.split(" ");

  return (
    <>
      {first}
      {rest.length > 0 && <span className="text-muted-foreground"> {rest.join(" ")}</span>}
    </>
  );
};

export default ProjectTitle;
