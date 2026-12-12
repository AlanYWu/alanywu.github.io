// One page per group at /projects/<id>/. A project joins a group through `group` in its frontmatter.
export const projectGroups = [
  {
    id: "brainwaves",
    title: "Brainwaves",
    summary: "Reading EEG and acting on it: steering VR by thought, a startup headset, a wheelchair, and a seizure warning.",
  },
  {
    id: "language-ai",
    title: "Language AI",
    summary: "Models that read what most people cannot: photographed Chinese braille, turned back into text.",
  },
  {
    id: "plant-signals",
    title: "Plant signals",
    summary: "How plants send and receive airborne chemical messages.",
  },
] as const;

export type ProjectGroupId = (typeof projectGroups)[number]["id"];
