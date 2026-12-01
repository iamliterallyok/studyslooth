(() => {
  const rawRoster = sessionStorage.getItem("pr");
  if (!rawRoster) return;

  let roster;
  try { roster = JSON.parse(rawRoster); }
  catch (error) { return; }

  const teamGroups = Array.isArray(roster.teams) ? roster.teams : [];
  const people = Array.isArray(roster.individuals)
    ? roster.individuals.map(name => String(name).trim()).filter(Boolean)
    : teamGroups.flatMap(team => Array.isArray(team.members) ? team.members : []).map(name => String(name).trim()).filter(Boolean);
  const individualMode = roster.playMode === "alliances" || roster.mode === "individual";

  if (roster.playMode === "alliances") {
    const field = document.getElementById("individnames");
    if (field) field.value = people.join("\n");
    const sizeSetting = document.querySelectorAll(".svi")[2];
    if (sizeSetting && people.length >= 4) sizeSetting.value = String(Math.min(8, Math.max(2, people.length - 2)));
    return;
  }

  if (individualMode) {
    if (typeof dgr !== "undefined") dgr = false;
    const groups = document.getElementById("groups");
    const individuals = document.getElementById("individuals");
    const groupTab = document.querySelector(".groupbased");
    const individualTab = document.querySelector(".individualbased");
    if (groups) groups.classList.add("hidden");
    if (individuals) individuals.classList.remove("hidden");
    if (groupTab) groupTab.classList.remove("selected");
    if (individualTab) { individualTab.style.backgroundColor = "black"; individualTab.style.color = "white"; }
    const field = document.getElementById("individnames");
    if (field) field.value = people.join("\n");
    return;
  }

  if (typeof dgr !== "undefined") dgr = true;
  const groups = document.getElementById("groups");
  const individuals = document.getElementById("individuals");
  if (groups) groups.classList.remove("hidden");
  if (individuals) individuals.classList.add("hidden");

  const countToLoad = Math.min(10, teamGroups.length);
  while (document.querySelectorAll("#actualgroups .group").length < countToLoad) {
    const group = document.createElement("div"); group.className = "group";
    const teamName = document.createElement("input"); teamName.className = "teamname"; teamName.placeholder = "Team Name...";
    const memberNames = document.createElement("textarea"); memberNames.className = "names"; memberNames.placeholder = "Team Members' Names...";
    const remove = document.createElement("img"); remove.className = "remove"; remove.src = "../../media/images/delete.png";
    remove.addEventListener("click", () => {
      if (document.querySelectorAll("#actualgroups .group").length <= 1) return;
      group.remove();
      numgroups = document.querySelectorAll("#actualgroups .group").length;
      window.dispatchEvent(new Event("resize"));
    });
    group.append(teamName, memberNames, remove);
    document.getElementById("actualgroups").appendChild(group);
    numgroups = document.querySelectorAll("#actualgroups .group").length;
  }
  const cards = document.querySelectorAll("#actualgroups .group");
  teamGroups.slice(0, cards.length).forEach((team, index) => {
    const card = cards[index];
    const teamName = card.querySelector(".teamname");
    const memberNames = card.querySelector(".names");
    if (teamName) teamName.value = String(team.name || `Team ${index + 1}`);
    if (memberNames) memberNames.value = (Array.isArray(team.members) ? team.members : []).join("\n");
  });
  window.dispatchEvent(new Event("resize"));
})();
