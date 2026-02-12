"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import Input from "../components/Input";
import Button from "../components/Button";
import Modal from "../components/Modal";

import { planner } from "../lib/planner";
import { generator } from "../lib/generator";
import { explainer } from "../lib/explainer";

const componentMap = {
  Navbar,
  Card,
  Input,
  Button,
  Modal
};

export default function Page() {
  const [prompt, setPrompt] = useState("");
  const [history, setHistory] = useState([]);
  const [ui, setUi] = useState([]);


  const [explanation, setExplanation] = useState("");

  function generateUI() {
  setUi(prevUI => {
    const plan = planner(prompt, prevUI);
    const generated = generator(plan);

    setHistory(h => [...h, prevUI]);
    setExplanation(explainer(plan));

    return generated;
  });
  }


  <button
  onClick={() => {
    setHistory(h => {
      if (h.length === 0) return h;

      const last = h[h.length - 1];
      setUi(last);
      return h.slice(0, -1);
    });
  }}
 >
  Roll Back
 </button>





  function renderComponent(comp, i) {
    const Comp = componentMap[comp.type];
    if (!Comp) return null;

    return (
      <Comp key={i} {...comp.props}>
        {comp.children?.map(renderComponent)}
      </Comp>
    );
  }

  return (
  <div style={{ display: "flex", height: "100vh" }}>
    <div style={{ width: "30%", padding: 16 }}>
      <h3>AI Chat</h3>

      <textarea
        rows={6}
        style={{ width: "100%" }}
        value={prompt}
        onChange={e => setPrompt(e.target.value)}
      />

      <div style={{ marginTop: 8 }}>
        <button onClick={generateUI}>Generate UI</button>

        <button
          style={{ marginLeft: 8 }}
          onClick={() => {
            setHistory(h => {
              if (h.length === 0) return h;

              const last = h[h.length - 1];
              setUi(last);
              return h.slice(0, -1);
            });
          }}
        >
          Roll Back
        </button>
      </div>

      <p><b>Explanation</b></p>
      <p>{explanation}</p>
    </div>

    <div style={{ width: "70%", borderLeft: "1px solid #ccc" }}>
      {ui.map(renderComponent)}
    </div>
  </div>
  );

}
