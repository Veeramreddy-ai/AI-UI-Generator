export function planner(prompt, currentUI = []) {
  const text = prompt.toLowerCase();

  // BASE GENERATION (only if UI is empty)
  if (text.includes("settings") && currentUI.length === 0) {
    return {
      components: [
        { type: "Navbar", props: { title: "Settings" } },
        {
          type: "Card",
          children: [
            { type: "Input", props: { label: "Username" } },
            { type: "Input", props: { label: "Email" } },
            { type: "Button", props: { label: "Save" } }
          ]
        }
      ]
    };
  }

  // INCREMENTAL EDIT (add modal)
  if (text.includes("modal") && currentUI.length > 0) {
    const hasModal = currentUI.some(c => c.type === "Modal");
    if (hasModal) {
      return { components: currentUI };
    }

    return {
      components: [
        ...currentUI,
        {
          type: "Modal",
          props: { title: "Settings" },
          children: [
            { type: "Input", props: { label: "Theme" } },
            { type: "Button", props: { label: "Save Theme" } }
          ]
        }
      ]
    };
  }

  return { components: currentUI };
}

