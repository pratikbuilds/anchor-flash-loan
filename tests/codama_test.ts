import { createFromRoot } from "codama";
import { rootNodeFromAnchor } from "@codama/nodes-from-anchor";
import type { AnchorIdl } from "@codama/nodes-from-anchor";
import { getAllPrograms, getAllInstructions } from "@codama/nodes";
import BlueshiftAnchorFlashLoan from "../target/idl/blueshift_anchor_flash_loan.json";

(async () => {
  const codama = createFromRoot(
    rootNodeFromAnchor(BlueshiftAnchorFlashLoan as AnchorIdl)
  );

  const root = codama.getRoot();
  const program = getAllPrograms(root).find(
    (program) => program.name === "blueshiftAnchorFlashLoan"
  );

  console.log("program", program);

  if (!program) throw new Error("Program not found in Codama root");

  const borrowIx = getAllInstructions(program).find(
    (ix) => ix.name === "borrow"
  );
  console.log("borrowIx", borrowIx);
  if (!borrowIx) throw new Error("Instruction 'borrow' not found");
})();
