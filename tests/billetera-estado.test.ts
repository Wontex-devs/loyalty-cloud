// Estado «guardada en la billetera»: si Google no responde, no se puede afirmar que alguien no la tiene.
import { test } from "node:test";
import assert from "node:assert/strict";
import { billeterasDe } from "../src/lib/wallet/invite.ts";

test("con Google consultado, quien no aparece no la tiene guardada", () => {
  assert.deepEqual(billeterasDe({ a: ["google"] }, true, "a"), ["google"]);
  assert.deepEqual(billeterasDe({ a: ["google"] }, true, "b"), []);
});

test("si Google no respondió, quien no está en Apple queda sin dato, no «Sin guardar»", () => {
  assert.deepEqual(billeterasDe({ a: ["apple"] }, false, "a"), ["apple"]);
  assert.equal(billeterasDe({ a: ["apple"] }, false, "b"), null);
});
