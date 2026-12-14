---
title: "Wie wir mit lokaler KI 165 Gerichtsurteile ausgewertet haben"
description: "In fünf Schritten: Wie wir bei SRF Data grosse Dokumentmengen mit Sprachmodellen codieren – und wie wir prüfen, ob wir den Resultaten trauen können."
pubDate: 2026-12-07
tags: ["Datenjournalismus", "KI"]
heroImage: "/images/blog/llm-classifier-teaser.webp"
contactBox: true
relatedStory:
  title: "169 versuchte Femizide – so brutal ist die Gewalt gegen Frauen"
  url: "https://www.srf.ch/news/schweiz/exklusive-recherche-169-versuchte-femizide-so-brutal-ist-die-gewalt-gegen-frauen"
---

165 Gerichtsurteile, manche weit über 100 Seiten lang, und zu jedem Urteil mehr als 260 Fragen. Normalerweise bräuchte man dafür ganze Forschungsgruppen und würde studentische Hilfskräfte wochenlang die Fragen zu den Urteilen beantworten lassen («Codieren»). Mittlerweile können dafür aber auch [grosse Sprachmodelle (LLMs) verwendet werden](https://www.pnas.org/doi/10.1073/pnas.2305016120). Dadurch wird der Prozess erheblich beschleunigt und damit auch für Journalist:innen interessant. Wir haben mit dieser Methode zuletzt [Gerichtsurteile zu versuchten Femiziden](https://www.srf.ch/news/schweiz/exklusive-recherche-169-versuchte-femizide-so-brutal-ist-die-gewalt-gegen-frauen) untersucht, um mehr über die Hintergründe der Taten und die Lebensumstände der Täter zu erfahren. **Ich zeige hier in fünf Schritten**, wie wir solche Projekte bei SRF Data angehen und welche Erfahrungen wir damit gemacht haben.

## 1.) Die KI-Schnittstelle

Als Erstes brauchen wir ein Modell, das unsere Fragen beantwortet. Oder mehrere davon. Da wir nicht alles von Hand machen wollen, sondern mit einem Skript (Details siehe Schritt 4), benötigen wir eine **Programmier-Schnittstelle (API)**. Alle grossen Anbieter bieten eine solche an, es gibt aber auch Plattformen wie OpenRouter oder das europäische cortecs.ai, die eine Vielzahl verschiedener Modelle über dasselbe Portal anbieten. Die Schnittstellen sind ohnehin weitgehend standardisiert, ein späterer Modellwechsel ist also meist mit wenig Aufwand verbunden. Bezahlt wird pro Nutzung.

**Welches Modell** man wählt, hängt von Inhalt, Sprache und Länge der Dokumente ab. Grundsätzlich können alle aktuellen Modelle gut mit Text-Aufgaben umgehen. Je nach Aufgabe muss es auch nicht unbedingt das Flaggschiff-Modell sein. Die Washington Post hat [Tweets mit Claude Haiku analysiert](https://www.washingtonpost.com/technology/2026/04/24/musk-online-posts-race-whiteness/), dem kleinsten und günstigsten Modell von Anthropic. Ein paar Tests mit den Dokumenten in einem Chatbot geben einen ersten Eindruck. Für Ton- und Bild-Dokumente gibt es auch multimodale Modelle.

Bei **langen Dokumenten** lohnt es sich, auf das Kontextfenster des Modells zu achten. Es entscheidet, ob die KI das gesamte Dokument überhaupt verarbeiten kann – oder im schlimmsten Fall mitten im Dokument abbricht. Gemessen wird es in Tokens, den Texteinheiten, mit denen Sprachmodelle rechnen (grob gesagt Wörter oder Wortteile). Aktuelle Flaggschiff-Modelle verarbeiten alle mindestens eine Million Tokens. Das entspricht rund 550’000 Wörtern oder über 1’000 Seiten und reicht damit für fast jedes Dokument.

Etwas kniffliger wird’s, wenn die Dokumente schützenswerte Daten enthalten. Im Falle unserer Gerichtsurteile beispielsweise Klarnamen von Opfern und Tätern. Daten, die wir nicht auf fremde Server transferieren wollen. Dann kommen **lokale Modelle** ins Spiel. Also KI, die auf den eigenen Rechnern läuft. Wir haben mit [Qwen 3.8](https://huggingface.co/unsloth/Qwen3.8-27B-NVFP4) gute Erfahrungen gemacht, aber auch [DeepSeek-V4-Flash](https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-DSpark) hat gute Antworten geliefert. Die Auswahl ist gross und auch hier lohnt sich Ausprobieren.

Um solche Modelle zu betreiben, braucht es **entsprechende Hardware**, in unserem Fall zwei gekoppelte DGX Spark. Aber auch moderne Apple-Geräte sind dafür geeignet. Die Preise für diese Hardware sind in letzter Zeit stark gestiegen. In der Regel lohnt sich eine solche Investition aber, da die Rechenleistung lange und auch für andere Projekte genutzt werden kann. Zudem fallen keine API-Kosten an, was sich insbesondere bei mehreren Durchläufen bemerkbar macht. Und je nach Art der Daten gibt es schlicht keine Alternative.

![Die zwei gekoppelten DGX-Spark](/images/blog/dgx-sparks.webp "Unser Rechenzentrum im Taschenformat: Zwei gekoppelte DGX Spark mit insgesamt 256 GB Unified Memory.")

## 2.) Die Dokumente vorbereiten

Bevor wir die Dokumente an die KI schicken können, sollten wir sie vorbereiten («Ingest»). Dabei wandeln wir PDFs, Word-Dokumente etc. **in rohe Textdateien** um (typischerweise TXT- oder Markdown-Dateien). Oder wir transkribieren Interviews oder erstellen Screenshots aus einem langen Video, je nach Art unserer Dokumente und unserer Fragestellung.

Wir **sparen damit Zeit** in der späteren Verarbeitung sowie Speicherplatz. Zudem können wir so auch die maximale und durchschnittliche Grösse der Dokumente ausrechnen, um sie mit dem Kontextfenster der Modelle abzugleichen. Bei den Gerichtsurteilen zu den versuchten Femiziden umfasste das längste Urteil 174 Seiten mit fast 150’000 Tokens, was in das Kontextfenster von Qwen 3.8 (262’144 Tokens) passt.

Achtung: Dass ein Dokument technisch in den Kontext passt, heisst nicht, dass die Modelle den Inhalt auch «verstehen». Gerade ältere oder weniger leistungsstarke Modelle leiden unter dem [«Lost in the middle»-Problem](https://doi.org/10.48550/arXiv.2307.03172): Sie extrahieren Informationen am Anfang und Ende eines langen Texts besser als solche in der Mitte. Das sollte man im nächsten Schritt überprüfen.

## 3.) Der Fragenkatalog und der Prompt

Sind alle technischen Vorbereitungen getroffen, kümmern wir uns um die inhaltlichen Fragen. Dafür notieren wir unsere Fragen in einem **Fragenkatalog**, einem «Codebook». In der Regel lohnt es sich, hier auf **klar abgrenzbare Ja-/Nein-Fragen** zu setzen, weil sie am verlässlichsten beantwortet werden. Diese Erfahrung hat auch die BBC bei ihrer [Recherche in Social-Media-Posts russischer Nationalisten](https://reutersinstitute.politics.ox.ac.uk/news/how-bbc-eye-built-multi-agent-ai-system-sift-through-ten-thousand-russian-social-media-posts) gemacht. Zu jeder Frage erfassen wir auch die möglichen Antwortoptionen, also «ja», «nein» und – um Halluzinationen zu vermeiden – auch «nicht ersichtlich», wenn ein Dokument nichts zur gestellten Frage enthält.

![Auszug aus dem Fragekatalog](/images/blog/auszug-codebook-v10.webp "Auszug aus dem Codebook: Die meisten Fragen sind Ja-/Nein-Fragen mit drei Antwortoptionen, inklusive «nicht ersichtlich».")

Neben den geschlossenen Fragen verwenden wir teilweise auch offenere Fragen, um mögliche Nuancen abzufangen. Sie werden in der Regel mit Freitext beantwortet. Zudem bauen wir einzelne **Fangfragen** ein, also solche, die das Modell aus den Dokumenten gar nicht beantworten kann. So testen wir später, ob das Modell trotzdem etwas halluziniert oder korrekterweise «nicht ersichtlich» auswählt.

Sind die Fragen definiert, sollte ein **Gold-Standard** erstellt werden. Dafür beantworten wir die Fragen selbst, am besten im Team, für einen kleinen, zufällig ausgewählten Teil der Dokumente. Unsere Antworten können wir anschliessend mit denen des Modells abgleichen. Den Gold-Standard nutzen wir, um unser weiteres Vorgehen zu planen: Welches Modell beantwortet unsere Fragen am verlässlichsten? Welche Konfigurationen, beispielsweise mit oder ohne Reasoning, funktionieren am besten? Damit lässt sich auch hochrechnen, wie viel Zeit ein Durchlauf für alle Dokumente benötigt und – falls wir eine API benutzen – was er kostet. Und sollten unsere Fragen zu komplex sein, sodass sich das Vorhaben nicht umsetzen lässt, merken wir das so möglichst früh.

Zusätzlich zu den Fragen formulieren wir einen **Prompt**, der mit allen Fragen mitgeschickt wird. Er definiert den Kontext (beispielsweise: «Du codierst Schweizer Gerichtsurteile zum Thema …») und enthält notwendige Begriffsdefinitionen. Auch der Prompt lässt sich mit dem Gold-Standard verbessern. Stellen wir beispielsweise fest, dass ein Begriff in einem ersten Durchlauf zu uneinheitlich interpretiert wird (siehe Begründung), können wir ihn im Prompt besser eingrenzen und in einem zweiten Durchlauf überprüfen, ob sich damit die Übereinstimmung zwischen Mensch und Maschine verbessert.

Im Prompt legen wir auch fest, in welcher Form wir die Antwort vom Modell erwarten. Die meisten Modelle unterstützen sogenannte Structured Outputs, bei denen wir ein JSON-Schema vorgeben, in dem das Modell antworten muss. Das ist der eigentliche Sinn und Zweck des ganzen Aufwands: Damit wandeln wir **Fliesstext in tabellarische Daten** um, was uns später eine strukturierte Auswertung ermöglicht.

## 4.) Die automatische Codierung

Nach all den Vorbereitungen folgt nun die eigentliche Codierung. Dafür nutzen wir ein **Skript (Python)**, das in einer Schleife folgende Schritte abarbeitet:

![Ablauf-Diagramm der LLM-Klassifizierung](/images/blog/llm-classifier-loop.webp "Das Skript arbeitet die Dokumente in einer Schleife ab.")

1. Finde alle uncodierten Dokumente
2. Wähle ein Dokument und kombiniere es mit Fragen und Kontext zu einem Prompt
3. Schicke den Prompt an das Sprachmodell (API)
4. Überprüfe die strukturierten Antworten des Modells auf das geforderte Schema (Pydantic)
5. Speichere die Antworten in einer Datenbank (bspw. SQLite)
6. Beginne von vorn, bis alle Dokumente codiert sind

Punkt 1 stellt sicher, dass wir auch nach einem Abbruch des Skripts an derselben Stelle weitermachen können. Das setzt natürlich Punkt 5 voraus, bei dem wir **jede Antwort direkt speichern** – und nicht etwa erst im Arbeitsspeicher sammeln, um die Antworten ganz am Schluss alle auf einmal in eine Excel-Datei zu schreiben. Planen wir mehrere Durchläufe, beispielsweise mit dem Gold-Standard, vergeben wir jeweils eine Run-ID. So haben wir eindeutige Kombinationen von Durchlauf, Dokument und Frage/Antwort. Zusätzlich speichern wir zu jedem Durchlauf, welches Modell mit welchen Einstellungen (Temperatur, Reasoning, etc.) und welche Prompt-Version verwendet wurde. So bleiben die Resultate auch Monate später nachvollziehbar.

Bei vielen Fragen und langen Dokumenten kann dieser Prozess einige Zeit in Anspruch nehmen. Die Gerichtsurteile waren teilweise über 100 Seiten lang, und unser Codebook umfasste 264 Fragen. Indem man den Vorgang parallelisiert, lässt sich Zeit sparen. Dabei spielt die **Laufzeitumgebung** eine Rolle, in der die lokalen Modelle betrieben werden. Mit dem Wechsel von Ollama auf vLLM konnten wir die Laufzeit von circa acht Tagen auf etwa zwei Tage reduzieren, weil vLLM den freien Speicher effizienter organisiert und mehrere Anfragen gleichzeitig verarbeiten kann.

## 5.) Evaluation

Am Ende wollen wir sicher sein, dass das Sprachmodell sauber gearbeitet hat. In Schritt 1 (erste Tests) und Schritt 3 (Gold-Standard) haben wir bereits geprüft, ob wir dem Sprachmodell diese Aufgabe grundsätzlich zutrauen können. Im Nachhinein stehen uns verschiedene Prüfmechanismen zur Verfügung.

Einerseits weisen wir die Modelle jeweils an, ihre Antworten mit einem **wörtlichen Zitat** zu belegen. In einer Stichprobe können wir überprüfen, ob die Antwort auch für uns Sinn ergibt. Zudem lässt sich mit einem einfachen Python-Skript testen, ob das Zitat auch wirklich im Dokument vorkommt – oder ob das Modell halluziniert. Und wenn wir etwas mehr Kontext benötigen, können wir das Zitat kopieren und finden über die Suchfunktion schnell die entsprechende Stelle im Dokument. Das ist insbesondere bei langen Gerichtsdokumenten praktisch.

![Beispiel für Antwort mit Zitat und Begründung](/images/blog/beispiel-zitate-begruendung.webp "Zu jeder Antwort liefert das Modell ein wörtliches Zitat aus dem Urteil und eine Begründung.")

Zusätzlich verlangen wir vom Modell eine **Begründung** für die jeweilige Antwort. Die Idee stammt vom «Chain-of-Thought-Prompting», das mittlerweile viele Modelle von selbst anwenden (Reasoning), und soll zu besseren Antworten führen. Die Begründung lässt sich aber auch in Stichproben überprüfen. Sie spielt insbesondere im Vergleich mit dem Gold-Standard eine Rolle: Hier wird klar, wenn das Modell Begriffe oder ganze Fragen anders interpretiert als wir – und wir eventuell den Prompt nachschärfen müssen. Im Fall der Gerichtsurteile hat die Begründung beispielsweise gezeigt, dass die verwendeten Modelle auch unterscheiden können, ob etwas gerichtlich festgestellt oder nur von der Verteidigung behauptet wurde. Und das auch in langen Dokumenten.

Zuletzt überprüfen wir die Inter-Rater-Reliabilität, also die **Übereinstimmung zwischen Mensch und Maschine** sowie zwischen menschlichen Codierenden. Dafür wählen wir zufällig ein Subset von Dokumenten und codieren diese von Hand – ähnlich wie beim Gold-Standard, aber zwingend mit anderen Dokumenten! Die genaue Messmethode hängt von der Art der Fragen und Antworten sowie deren Vollständigkeit ab. Ein in den Sozialwissenschaften gebräuchliches Mass ist Krippendorffs Alpha: 1 bedeutet vollständige Übereinstimmung, 0 eine rein zufällige; ab 0,8 gilt eine Codierung als verlässlich. Im Falle der Gerichtsurteile lag die Übereinstimmung zwischen Mensch und Modell bei einem Alpha von 0,93 (n = 9 Urteile, 138 Fragen, 1’656 Antworten) und damit im selben Bereich wie die Übereinstimmung zwischen den zwei menschlichen Codierenden (ebenfalls 0,93).

Die hier beschriebene Methode haben wir auch schon bei Recherchen zu [TikTok-Videos](https://www.srf.ch/news/schweiz/radikalisierung-auf-tiktok-der-toxische-sog-der-manosphere) und in den [Epstein-Files](https://www.srf.ch/news/schweiz/epstein-files-epsteins-spuren-zu-dutzenden-eliteschulen-auch-in-der-schweiz) angewendet. Sie lässt sich theoretisch auf jede Art von Datensatz übertragen, von Social-Media-Posts über Gerichtsurteile bis hin zu E-Mail-Postfächern. Trotz KI nehmen solche Auswertungen aber einige Zeit in Anspruch: Man muss sich das nötige Kontextwissen aneignen, die Dokumente beschaffen, die Fragen präzise formulieren und einen Gold-Standard etablieren. Sie lohnen sich also vor allem für Datensätze, die aufgrund ihrer Grösse keine manuelle Bearbeitung zulassen. Und von denen wir uns Antworten auf relevante Fragen unserer Zeit erhoffen können.
