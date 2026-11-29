<script lang="ts">
  import type { ComponentProps, FC } from "react";
  import StrictClicker from "./Clicker";

  // Props are optional: this fixture intentionally renders Clicker with missing props.
  const Clicker = StrictClicker as FC<
    Partial<ComponentProps<typeof StrictClicker>>
  >;

  const react = sveltify({ Clicker });

  let count = 1;
</script>

<h2>prop and event</h2>
<react.Clicker
  {count}
  onCount={(next) => {
    count = next;
  }}
></react.Clicker>
<h2>prop and Prop event</h2>
<react.Clicker
  count={10}
  onCount={() => {
    console.info("count");
  }}
></react.Clicker>
<h2>prop</h2>
<react.Clicker {count}></react.Clicker>
<h2>.</h2>
<react.Clicker></react.Clicker>
