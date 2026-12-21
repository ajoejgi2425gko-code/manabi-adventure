# ハートミネラル ～七色の魔法石～ 開発状況

開発ルールは [AGENTS.md](AGENTS.md) に従う。版の更新時は適用範囲と検証結果を別々に更新する。

## 開発基準

| 区分 | 版・状態 | 根拠 |
| --- | --- | --- |
| 最新正式版 | v1263 | main の cab72fe、[正式版引き継ぎ](docs/v1263/正式版引き継ぎ.md) |
| 引き継ぎ対象 | dev1288 | 受領した統合ZIPの HANDOFF.md と HANDOFF.json |
| 統合済み開発版 | dev1288 | dev/heart-mineral-dev1288 の 36f6229 に dev1264～dev1288 の25回分を一括適用 |
| 未統合の差分 | 受領した25回分の範囲で0件 | HANDOFF.cjs の照合で76ファイル一致、pending 0 |
| 正式版への反映 | 未実施 | main への統合、正式昇格、公開は承認待ち |

## dev1288 の検証と残課題

- 取り込み時点の差分は git diff --shortstat cab72fe 36f6229 で76ファイル。照合には受領ZIP内の HANDOFF.cjs と HANDOFF.json を使用した。以降の変更は取り込みコミットと分ける。
- index.html は data/campaign.js、engine/hm-core.js、engine/story-continuity1288.js の順で読み込む。タイトルは dev1265、sw.js のキャッシュ名は dev1264 のまま。追加スクリプトのキャッシュ対象と併せて見直す。
- node test1288.cjs は仮データで8項目合格。本編の上記3ファイルを同じ順で Node.js の同一 VM コンテキストに読み込むと、HMCore.episodes は35話あるが、HMContinuity1288 は integrated: false、reason: 'episodes missing' となる。
- 次の優先課題は const HMCore と globalThis.HMCore の参照方法の不一致を直し、本編データで回帰テストを追加すること。第2章・第3章の第4話で救出と復旧が重複せず、既存の選択肢と変身演出が保たれることを確認する。
- 実ブラウザ・実機検収は未実施。既存課題は [v1263の統合課題台帳](docs/v1263/HM_統合課題台帳_dev1262_独立QA.csv) のIDを継承する。全25課題と開発差分の突き合わせは未完了。

## 理想UIの参照資料

AGENTS.md の「物語・画面・素材」で参照する理想UIは、ユーザー指定の「理想UI.zip」。UIの設計・改修時に対象画面と照合する。

- 原本はリポジトリ外の `%USERPROFILE%\OneDrive\デスクトップ\理想\理想UI.zip` にある。
- PNG 8点、WebP 2点、SVG 1点。ZIPのCRC検査済み。ゲームへの素材採用や画面検収は別途扱う。
- SHA-256 `24389B4ECE8093728852398594A8784D99F94C99CEAF8031BB4722A87667843D`
