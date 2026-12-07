// Estado «guardada en la billetera»: si Google no responde, no se puede afirmar que alguien no la tiene.
import { test } from "node:test";
import assert from "node:assert/strict";
import { billeterasDe, conexionApple, MARGEN_REGISTRO_MS } from "../src/lib/wallet/invite.ts";

test("con Google consultado, quien no aparece no la tiene guardada", () => {
  assert.deepEqual(billeterasDe({ a: ["google"] }, true, "a"), ["google"]);
  assert.deepEqual(billeterasDe({ a: ["google"] }, true, "b"), []);
});

test("si Google no respondió, quien no está en Apple queda sin dato, no «Sin guardar»", () => {
  assert.deepEqual(billeterasDe({ a: ["apple"] }, false, "a"), ["apple"]);
  assert.equal(billeterasDe({ a: ["apple"] }, false, "b"), null);
});

test("conexión del iPhone: se espera un margen antes de decir que no quedó conectado", () => {
  const t = Date.parse("2026-12-07T02:37:05Z");
  const bajada = new Date(t).toISOString();
  assert.equal(conexionApple(null, false, t), "sin-descargar");
  assert.equal(conexionApple(bajada, false, t + 4_000), "comprobando");
  assert.equal(conexionApple(bajada, false, t + MARGEN_REGISTRO_MS), "sin-conectar");
  // Registrado manda siempre, aunque se haya bajado antes de que se anotaran las descargas.
  assert.equal(conexionApple(bajada, true, t + 60_000), "conectada");
  assert.equal(conexionApple(null, true, t), "conectada");
});
