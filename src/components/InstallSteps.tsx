/** Without this, the Windows warning would stop many people. */
export function InstallSteps() {
  return (
    <ol className="list-decimal space-y-6 pl-6 text-lg leading-relaxed marker:font-bold">
      <li className="pl-2">
        <strong>Open the file you downloaded.</strong> If your browser holds it back, choose{" "}
        <em className="font-semibold not-italic">Keep</em>.
      </li>
      <li className="pl-2">
        <strong>Windows shows a blue warning.</strong> Choose{" "}
        <em className="font-semibold not-italic">More info</em>, then{" "}
        <em className="font-semibold not-italic">Run anyway</em>. It appears because Sippy is new
        and not signed yet.
      </li>
      <li className="pl-2">
        <strong>Look for the drop near the clock.</strong> No window opens. Windows may hide the
        icon behind the small arrow. Double-click the drop to choose your settings.
      </li>
    </ol>
  );
}
