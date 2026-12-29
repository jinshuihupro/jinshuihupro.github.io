const { test } = require("node:test");
const assert = require("node:assert/strict");
require("../assets/i18n/locale.js");
const languages = ["en","zh-hans","zh-hant","ja","ko","de","fr","es","it","pt-br"];
const pick = (path, prefs = []) => GoldmereLocale.resolve(new URL(path,"https://goldmere.app/"), prefs, languages);
test("explicit links and legacy fragments win over browser preference", () => {
  assert.equal(pick("?ct=app&lang=en#zh-hant", ["de"]), "en");
  assert.equal(pick("#zh-hans", ["fr"]), "zh-hans");
  assert.equal(pick("?lang=es-MX", ["ko"]), "es");
});
test("regional and script fallback", () => {
  for (const [tag, expected] of Object.entries({"pt_BR":"pt-br","pt-PT":"pt-br","zh-HK":"zh-hant","zh-Hant-TW":"zh-hant","zh-CN":"zh-hans","ja-JP":"ja","de-AT":"de"}))
    assert.equal(pick("?lang=unknown", ["xx",tag]), expected);
  assert.equal(pick("?lang=constructor", ["nl"]), "en");
  assert.equal(GoldmereLocale.resolve(new URL("https://goldmere.app/?lang=de"), ["ja"], ["en","ja"]), "ja");
});
test("Italian pages handle region codes and preserve older PicTailor language links", () => {
  assert.equal(pick("?lang=it-IT", ["en"]), "it");
  assert.equal(pick("", ["it-CH"]), "it");
  assert.equal(pick("#pt-BR", ["it"]), "pt-br");
  assert.equal(pick("#es", ["it"]), "es");
  assert.equal(pick("?lang=it#fr", ["en"]), "it");
  assert.equal(pick("#editor", ["it"]), "it");
});
