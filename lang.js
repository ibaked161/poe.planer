/* Sprache: Die Texte stehen auf Deutsch in der Seite. Für Englisch übersetzt dieses Skript sie beim Anzeigen. */
let LANG = 'de';
try { LANG = localStorage.getItem('poe2lang') || (/^de/i.test(navigator.language || 'de') ? 'de' : 'en'); } catch {}
const LOC = LANG === 'en' ? 'en-GB' : 'de-DE';
document.documentElement.lang = LANG;

/* Ganze Texte und Bezeichnungen vor einem Doppelpunkt oder einer Zahl */
const WORDS = {
  'Übersicht': 'Overview', 'Mein Charakter': 'My character', 'Wunsch-Build': 'Target build', 'Wunsch-Builds': 'Target builds', 'Schließen': 'Close',
  'Meine Charaktere': 'My characters', 'Code einsetzen': 'Paste code', 'Codes einsetzen': 'Settings and codes', 'Aktualisieren': 'Update', 'Von Level 1 nachbauen': 'Build from level 1',
  'Speichern': 'Save', 'Code kopieren': 'Copy code', 'Charakter aktualisieren': 'Update character', 'Link zu deiner Charakterseite auf poe.ninja': 'Link to your character page on poe.ninja',
  'Link speichern': 'Save link', 'Charakterseite öffnen': 'Open character page', 'Link ändern': 'Change link', 'Trotzdem aktualisieren': 'Update anyway', 'Abbrechen': 'Cancel',
  'Dein Weg zum Wunsch-Build': 'Your path to the target build', 'Im Baum zeigen': 'Show in tree', 'Anderer Wunsch-Build': 'Other target build', 'Wunsch-Build entfernen': 'Remove target build',
  'Gegenüberstellung': 'Comparison', 'Verlauf': 'History', 'Ausrüstung': 'Equipment', 'Werte': 'Stats', 'Passivbaum': 'Passive tree', 'Baum wird geladen': 'Loading tree',
  'Ganzer Build': 'Whole build', 'Aszendenz': 'Ascendancy', 'hast du': 'you have', 'noch nehmen': 'still to take', 'zurücksetzen': 'refund', 'Notizen': 'Notes',
  'Ähnliches Bild, das Original fehlt noch': 'Similar image, the original is still missing', 'Code von deinem Charakter einsetzen': 'Paste your character\u2019s code',
  'Code vom Wunsch-Build einsetzen': 'Paste the target build\u2019s code', 'Neuen Code hier einsetzen': 'Paste the new code here', 'Vergrößern': 'Zoom in', 'Verkleinern': 'Zoom out',
  'Passivbaum mit den gewählten Knoten. Die wichtigen Knoten stehen darunter als Liste.': 'Passive tree with the allocated nodes. The important nodes are listed below.',
  'Sprache': 'Language', 'Daten sichern': 'Back up data', 'Datensicherung': 'Backup',
  'Körperrüstung': 'Body Armour', 'Stiefel': 'Boots', 'Handschuhe': 'Gloves', 'Helm': 'Helmet', 'Amulett': 'Amulet', 'Gürtel': 'Belt', 'Bogen': 'Bow', 'Talisman': 'Charm', 'Klaue': 'Claw',
  'Wappenschild': 'Crest Shield', 'Turmschild': 'Tower Shield', 'Armbrust': 'Crossbow', 'Dolch': 'Dagger', 'Flegel': 'Flail', 'Flakon': 'Flask', 'Fokus': 'Focus', 'Juwel': 'Jewel',
  'Einhandaxt': 'One Hand Axe', 'Zweihandaxt': 'Two Hand Axe', 'Einhandkolben': 'One Hand Mace', 'Zweihandkolben': 'Two Hand Mace', 'Einhandschwert': 'One Hand Sword', 'Zweihandschwert': 'Two Hand Sword',
  'Kampfstab': 'Quarterstaff', 'Stab': 'Staff', 'Köcher': 'Quiver', 'Zepter': 'Sceptre', 'Speer': 'Spear', 'Falle': 'Trap', 'Zauberstab': 'Wand',
  'Waffe': 'Weapon', 'Nebenhand': 'Off hand', 'Rüstung': 'Armour', 'Ring links': 'Left ring', 'Ring rechts': 'Right ring', 'Zweitwaffe': 'Swap weapon',
  'Schaden pro Sekunde': 'Damage per second', 'Schaden/s': 'DPS', 'Effektives Leben': 'Effective life', 'Leben': 'Life', 'Energieschild': 'Energy Shield', 'Geist': 'Spirit', 'Ausweichen': 'Evasion',
  'Stärke': 'Strength', 'Geschick': 'Dexterity', 'Intelligenz': 'Intelligence', 'Feuer': 'Fire', 'Kälte': 'Cold', 'Blitz': 'Lightning',
  'Feuerresistenz': 'Fire resistance', 'Kälteresistenz': 'Cold resistance', 'Blitzresistenz': 'Lightning resistance', 'Chaosresistenz': 'Chaos resistance',
  'Dieser Code enthält keine berechneten Werte.': 'This code contains no calculated stats.', 'Unterstützung': 'Support', 'Deaktiviert': 'Disabled', 'aus': 'off', 'In diesem Set sind keine Skills.': 'This set has no skills.',
  'Keine Eigenschaften': 'No modifiers', 'Keine eigenen Werte': 'No stats of its own', 'Fehlt dir noch zum Wunsch-Build': 'Still missing for the target build', 'Hat der Wunsch-Build nicht, zurücksetzen': 'Not in the target build, refund it',
  'Gewählt': 'Allocated', 'Nicht gewählt': 'Not allocated', 'Der Beispiel-Build hat keinen Passivbaum.': 'The example build has no passive tree.', 'Tippe auf einen Knoten, um zu sehen, was er gibt.': 'Tap a node to see what it gives.',
  'Schlüsselknoten': 'Keystones', 'Große Knoten': 'Notables', 'Belohnungen aus Quests': 'Quest rewards', 'Quest-Belohnungen': 'Quest rewards',
  'Der Baum konnte nicht geladen werden. Lade die Seite neu.': 'The tree could not be loaded. Reload the page.', 'Ohne eigenen Charakter bekommst du einen Plan ab Level 1.': 'Without your own character you get a plan from level 1.',
  'wird angezeigt': 'shown', 'Ansehen': 'View', 'Nur kleine Unterschiede': 'Only small differences', 'Löschen': 'Delete', 'Wirklich löschen?': 'Really delete?', 'Umbenennen': 'Rename', 'Eigener Name': 'Your name for it',
  'Gespeichert': 'Saved', 'Kopiert': 'Copied', 'Kopieren nicht möglich': 'Could not copy', 'Speichern nicht möglich': 'Could not save', 'Code wird gelesen': 'Reading code', 'Wunsch-Build wird gelesen': 'Reading target build',
  'Link gespeichert.': 'Link saved.', 'Der Link konnte nicht gespeichert werden.': 'The link could not be saved.', 'Dein Level': 'Your level', 'Erledigt': 'Done', 'geschafft': 'done', 'Als Nächstes': 'Next up',
  'Kannst du jetzt holen': 'Available now', 'Juwelenfassung': 'Jewel socket', 'Übrige kleine Knoten': 'Remaining small nodes', 'Im Baum orange markiert': 'Marked orange in the tree',
  'Nächste Aszendenz-Prüfung schaffen': 'Complete your next ascendancy trial', 'Ausrüstung aktuell halten': 'Keep your gear up to date',
  'Alle paar Level eine bessere Waffe, sonst Leben, Resistenzen und Lauftempo': 'A better weapon every few levels, otherwise life, resistances and movement speed',
  'gleich': 'same', 'gleiches Unique': 'same unique', 'leer': 'empty', 'ohne Supports': 'no supports', 'hast du nicht': 'you don\u2019t have it', 'nutzt er nicht': 'not used', 'Verderbt': 'Corrupted', 'Gespiegelt': 'Mirrored',
  'Sturmkralle': 'Storm Talon', 'Dornenköcher': 'Thorn Quiver', 'Nebelblick': 'Mist Gaze', 'Aschenmantel': 'Ash Mantle', 'Funkengriff': 'Spark Grip', 'Windspur': 'Wind Trail', 'Tiefenauge': 'Deep Eye', 'Lebendiger Saphirring': 'Vivid Sapphire Ring', 'Seelenschleife': 'Soul Loop',
  'Tippe auf ein Item für seine Werte oder auf „Vergleich“ für beide nebeneinander.': 'Tap an item for its stats, or “Compare” to see both side by side.', 'Vergleich': 'Compare', 'Schaden/s der Waffe': 'Weapon DPS', 'davon körperlich': 'of that physical', 'davon Element und Chaos': 'of that elemental and chaos', 'Angriffe/s': 'Attacks/s', 'Kritische Trefferchance': 'Critical hit chance', 'Resistenzen zusammen': 'Total resistances',
  'Auf einen Blick': 'At a glance', 'Haben beide': 'Both have', 'Nur beim Wunsch-Build': 'Only the target build', 'Nur bei dir': 'Only you', 'Deins': 'Yours', 'Mit Wunsch-Build vergleichen': 'Compare with target build', 'Voriges Item': 'Previous item', 'Nächstes Item': 'Next item',
  'Quest-Belohnungen noch zu holen': 'Quest rewards still to get', 'Erst im Endgame': 'Endgame only', 'Aus der Kampagne hast du alles.': 'You have everything from the campaign.', 'Du hast alle dauerhaften Belohnungen.': 'You have all permanent rewards.',
  'Stand ist dein letzter Code. Verpasst ist nichts, du kannst jederzeit zurückreisen.': 'Based on your latest code. Nothing is lost, you can travel back at any time.',
  'Tippe auf einen Punkt, um zu sehen, was er gibt. Zieh mit zwei Fingern größer, dann stehen die Werte direkt an den Punkten.': 'Tap a point to see what it gives. Pinch to zoom in and the stats appear right next to the points.',
  'Quest-Belohnung': 'Quest reward', 'Juwelenplatz': 'Jewel socket', 'Großer Knoten': 'Notable', 'Startpunkt': 'Starting point', 'Kleiner Punkt': 'Small point', 'fehlt dir noch zum Wunsch-Build': 'still missing for the target build', 'hat der Wunsch-Build nicht, zurücksetzen': 'not in the target build, refund it', 'gewählt': 'allocated', 'nicht gewählt': 'not allocated',
  'Kleine Punkte': 'Small points', 'Alle Punkte zusammen': 'All points combined', 'Alles addiert, auch Aszendenz, Quests und beide Waffensets. Juwelen zählen nicht mit.': 'Everything added up, including ascendancy, quests and both weapon sets. Jewels are not counted.',
  'fehlt dir': 'missing', 'passt': 'done', 'Einbauen': 'Add', 'Seine Supports': 'Their supports', 'Später einbauen, selten und teuer': 'Add later, rare and expensive', 'Kann raus': 'Can go', 'Habt ihr beide': 'You both have', 'Ohne Supports': 'No supports', 'Fehlen dir noch': 'Still missing', 'Nutzt er nicht': 'Not used by the target build',
  'Tippe auf einen Skill, um zu sehen, was du ändern musst.': 'Tap a skill to see what you need to change.', 'Sein Hauptangriff ist': 'Their main attack is', ', deiner ist': ', yours is',
  'Tippe auf der Seite, die sich öffnet, auf „Copy PoB code“. Komm dann hierher zurück und tippe auf den Knopf.': 'On the page that opens, tap “Copy PoB code”. Then come back here and tap the button.', 'Kopierten Code einsetzen': 'Paste copied code', 'Seite nochmal öffnen': 'Open page again',
  'Tippe auf „Einsetzen“, wenn dein Handy fragt.': 'Tap “Paste” if your phone asks.', 'Dein Handy hat das Einsetzen nicht erlaubt. Halte das Feld gedrückt und wähle „Einsetzen“.': 'Your phone did not allow pasting. Long-press the field and choose “Paste”.', 'Es ist nichts kopiert. Tippe auf poe.ninja auf „Copy PoB code“, bis „Copied“ erscheint.': 'Nothing is copied. Tap “Copy PoB code” on poe.ninja until it says “Copied”.',
  'Meine': 'Mine', 'Seine': 'His', 'Ansicht': 'View', 'Du': 'You', 'Hauptskill': 'Main skill', 'Grün habt ihr beide, orange fehlt dir noch. Tippe auf ein Gem, um zu sehen, was es macht und wo du es bekommst.': 'Green is what you both have, orange is still missing for you. Tap a gem to see what it does and where to get it.',
  'Ansehen': 'View build', 'Vorbild': 'Target', 'Tippe auf einen, um ihn als Vorbild zu nehmen. Sie bleiben hier, bis du sie löschst.': 'Tap one to use it as your target. They stay here until you delete them.',
  'Besseren Build finden': 'Find a better build', 'Sucht auf poe.ninja Spieler mit deiner Klasse, die bessere Werte haben als du.': 'Searches poe.ninja for players of your class with better stats than you.',
  'Wichtig ist mir': 'I care most about', 'Schaden': 'Damage', 'Überleben': 'Survival', 'Höchstens Level': 'Maximum level', 'Mindestens so viel wie ich': 'At least as much as I have', 'Egal': 'Any', 'Passende Builds zeigen': 'Show matching builds',
  'Einen Spieler aus der Liste antippen, die besten stehen oben.': 'Tap a player in the list, the best are at the top.', 'Bei ihm auf „Copy PoB code“ tippen, bis „Copied“ erscheint.': 'Tap “Copy PoB code” there until it says “Copied”.',
  'Hierher zurückkommen und auf den Knopf tippen. Der Vergleich startet von selbst.': 'Come back here and tap the button. The comparison starts by itself.', 'Zurück': 'Back', 'Spieler mit deiner Klasse und besseren Werten': 'Players of your class with better stats', 'Öffne zuerst einen eigenen Charakter mit Aszendenz': 'Open a character of yours with an ascendancy first', 'Gefundenen Build hier einsetzen': 'Paste the build you found here',
  'Bringt dir:': 'Gives you:', 'Die Werte sind etwa so gut wie deine.': 'The stats are about as good as yours.',
  'Dafür neuen Charakter ab Level 1 anlegen': 'Create a new level 1 character for it', 'Level': 'Level'
};

/* Sätze und Satzteile, der Reihe nach. $1, $2 übernehmen den veränderlichen Teil */
const PHRASES = [
  ['Charakterseite öffnen und dort auf „Copy PoB code“ tippen, bis „Copied“ erscheint\\.', 'Open the character page and tap “Copy PoB code” until it says “Copied”.'],
  ['Hierher zurückkommen, lange in das Feld drücken und „Einsetzen“ wählen\\. Der Rest passiert von selbst\\.', 'Come back here, long-press the field and choose “Paste”. The rest happens by itself.'],
  ['Inoffizielles Fanprojekt\\. Baumdaten.*unterstützt\\.', 'Unofficial fan project. Tree data and item types come from Path of Building 2, the game images belong to Grinding Gear Games, prices come from poe.ninja. If an image is missing you see a similar one or a drawn symbol. Not affiliated with or endorsed by Grinding Gear Games.'],
  ['Der Build ist zu groß\\.', 'The build is too large.'], ['Füge zuerst einen Code ein\\.', 'Paste a code first.'],
  ['Links kann die Seite noch nicht öffnen\\. .*', 'Links are not supported yet. Open the link, copy the code there and paste it here.'],
  ['Das ist kein gültiger Code\\. .*', 'That is not a valid code. Copy it again in full.'], ['Dein Browser ist zu alt, um den Code zu lesen\\. .*', 'Your browser is too old to read the code. Please update it.'],
  ['Der Code ist unvollständig oder beschädigt\\. .*', 'The code is incomplete or damaged. Copy it again in full.'], ['Das ist kein Build aus Path of Building\\.', 'That is not a Path of Building build.'],
  ['Dieser Code ist für Path of Exile 1\\. .*', 'This code is for Path of Exile 1. Only Path of Building 2 builds work here.'], ['In diesem Code steckt kein Build\\.', 'There is no build in this code.'],
  ['Berechnet von Path of Building beim Export\\. .*', 'Calculated by Path of Building on export. Switching sets does not change these stats.'],
  ['nur ein Beispiel mit erfundenen Werten', 'just an example with made-up stats'], ['älterer Stand vom ', 'older state from '], ['einem früheren Tag', 'an earlier day'], ['Erster Stand, ', 'First state, '],
  ['(\\d+) Passivpunkte, (\\d+) in der Aszendenz', '$1 passive points, $2 in the ascendancy'], ['Der Build nutzt den älteren Baum (\\S+), einzelne Knoten können abweichen\\.', 'The build uses the older tree $1, some nodes may differ.'], ['(\\d+) Knoten sind unbekannt\\.', '$1 nodes are unknown.'],
  ['Ein neuer Code ersetzt den jetzigen Wunsch-Build von (.+)\\.$', 'A new code replaces the current target build of $1.'], ['Wird mit (.+) verglichen\\.$', 'Will be compared with $1.'],
  ['Ist das dein eigener Charakter\\? Dann tippe auf „Neuer Stand von (.+?)“\\. Willst du diesen Build nachbauen, tippe auf „Als Wunsch-Build für (.+?)“\\.', 'Is this your own character? Then tap “New state of $1”. If you want to copy this build, tap “Set as target for $2”.'],
  ['Willst du diesen Build nachbauen\\? Dann tippe auf „Als Wunsch-Build für (.+?)“\\.', 'Want to copy this build? Then tap “Set as target for $1”.'],
  ['Willst du diesen Build mit einem neuen Charakter spielen\\? .*', 'Want to play this build with a new character? Then tap “Build from level 1”.'],
  ['Als Wunsch-Build für ', 'Set as target for '], ['Neuer Stand von ', 'New state of '],
  ['Der Code wurde gelesen, enthält aber nichts Neues \\(Level (\\d+)\\)\\. .*', 'The code was read but contains nothing new (level $1). Check “Last fetched” on poe.ninja to see when your data was last updated there.'],
  ['^Aktualisiert\\. Das ist neu:$', 'Updated. This is new:'], ['Der neue Stand wird angezeigt, konnte aber nicht gespeichert werden\\. .*', 'The new state is shown but could not be saved. Storage is full.'],
  ['Der Wunsch-Build wird angezeigt, konnte aber nicht gespeichert werden\\. .*', 'The target build is shown but could not be saved. Storage is full.'], ['Speichern nicht möglich\\. Der Speicher ist voll\\.', 'Could not save. Storage is full.'],
  ['Noch keiner gespeichert\\. .*', 'None saved yet. Tap the gear and paste a code under “My character”.'], ['Noch keine\\. Tippe auf das Zahnrad .*', 'None yet. Tap the gear and paste a code under “Target build”.'],
  ['Das ist der Code vom Beispiel-Build, nicht der von deinem Charakter\\.', 'That is the example build\u2019s code, not your character\u2019s.'], ['Das ist der Code vom Beispiel-Build\\..*', 'That is the example build\u2019s code. Paste one from Path of Building 2 or poe.ninja.'],
  ['Gespeichert\\. Mit dem Link .*', 'Saved. With the link you can update this character quickly later.'], ['Das ist kein Link zu einem PoE2-Charakter\\. .*', 'That is not a link to a PoE2 character. Open your character on poe.ninja and copy the address there.'],
  ['Der Code ist ein (.+?), gespeichert ist ein (.+?)\\. Ist das wirklich derselbe Charakter\\?', 'The code is a $1, the saved one is a $2. Is this really the same character?'],
  ['Der Code hat Level (\\d+), gespeichert ist Level (\\d+)\\. Ist das wirklich derselbe Charakter\\?', 'The code is level $1, the saved one is level $2. Is this really the same character?'],
  ['Das ist dein eigener Charakter\\. .*', 'That is your own character. Paste the code of another build.'],
  ['Achtung: Der Wunsch-Build ist (.+?), du spielst (.+?)\\. .*', 'Careful: the target build is a $1, you play a $2. You start somewhere else in the tree, so much of it will not fit.'],
  ['Der Wunsch-Build hat eine andere Aszendenz \\((.+?)\\)\\. .*', 'The target build has a different ascendancy ($1). I leave out the ascendancy points.'],
  ['Du brauchst nicht gleich alle Supports\\. .*', 'You don\u2019t need all supports right away. Use the upper ones first, as soon as a skill has room.'],
  ['Passt schon: ', 'Already right: '], ['Nutzt der Wunsch-Build nicht: ', 'Not used by the target build: '], ['Hat der Wunsch-Build nicht: ', 'Not in the target build: '],
  ['Kommt vom Item ', 'Comes from the item '], ['Bekommst du durch die Aszendenz ', 'Granted by the ascendancy '], ['Diese Gemme kann man nicht selbst schneiden, .*', 'This gem cannot be cut, it comes from an item or the passive tree'],
  [', anfangs reicht ', ', at first use '], ['^Hol dir den Skill ', 'Get the skill '], ['^Support zuerst: ', 'Supports first: '], ['^Supports bei (.+) anpassen$', 'Adjust the supports of $1'],
  ['^(.+) durch (.+) ersetzen$', 'Replace $1 with $2'], ['(.+?) durch (.+?) ersetzen', 'replace $1 with $2'], ['^(.+) entfernen$', 'Remove $1'], ['([^,]+) entfernen', 'remove $1'],
  ['Der fertige Baum hat (\\d+) Punkte, .*', 'The finished tree has $1 points, which you get over time from levels and quests. Go in order, “P.” shows the points to the next goal.'],
  ['Ein Punkt fehlt dir\\.', 'You are missing one point.'], ['(\\d+) Punkte fehlen dir\\.', 'You are missing $1 points.'], ['Dir fehlt kein Punkt\\.', 'You are not missing any points.'],
  ['Einen Punkt hat der Wunsch-Build nicht\\.', 'One of your points is not in the target build.'], ['(\\d+) Punkte hat der Wunsch-Build nicht\\.', '$1 of your points are not in the target build.'],
  ['Die kannst du beim Hooded One gegen Gold zurücksetzen, darunter ', 'You can refund them for gold at the Hooded One, including '], ['Die kannst du beim Hooded One gegen Gold zurücksetzen', 'You can refund them for gold at the Hooded One'],
  ['(\\d+) Punkte bekommst du erst mit weiteren Leveln und Quests\\.', '$1 points only come with more levels and quests.'], ['Geh der Reihe nach vor, „P\\.“ zeigt die Punkte bis zum nächsten Ziel\\.', 'Go in order, “P.” shows the points to the next goal.'],
  ['^Im Passivbaum zu ', 'In the passive tree, go to '], ['reicht etwa ab Level ', 'enough from about level '], ['etwa ab Level ', 'from about level '], ['ab Level ', 'from level '], ['^1 Punkt\\b', '1 point'], ['(\\d+) Punkte\\b', '$1 points'],
  ['^Aszendenz (.+) freischalten$', 'Unlock the ascendancy $1'], ['^Danach zu ', 'Then go to '], ['Die Aszendenz (.+?) schaltest du mit deiner ersten Prüfung \\(Trial\\) in Akt 2 frei\\. .*', 'You unlock the ascendancy $1 with your first trial in act 2. Each further trial gives 2 points.'],
  ['^(.+) besorgen$', 'Get $1'], ['^Kostet nur etwa ', 'Costs only about '], [', ab etwa ', ', from about '], ['^Ab etwa ', 'From about '], ['Du trägst (.+?)\\. Achte auf diese Werte:', 'You wear $1. Look for these stats:'], ['Du trägst ', 'You wear '],
  ['Hier hast du noch nichts\\. Achte auf diese Werte:', 'Nothing here yet. Look for these stats:'], ['Das ist die fertige Ausrüstung, die brauchst du beim Leveln noch nicht\\.', 'This is the finished gear, you don\u2019t need it while leveling.'],
  ['Zuerst die Uniques, weil .*', 'Uniques first, because the build may rely on them. For the other items the stats matter, not the name. Tap an item to see all its stats.'], ['Diese Werte steigen durch die Schritte oben und durch dein Level\\.', 'These stats rise through the steps above and with your level.'],
  ['Der Schaden gilt links für (.+?) und rechts für (.+?), er ist .*', 'Damage is for $1 on the left and $2 on the right, so it is only roughly comparable.'], ['einen anderen Skill', 'another skill'],
  ['Tippe auf ein Item, um .*', 'Tap an item to see its modifiers.'], ['Weiß sind Supports, .*', 'White supports are only on one side.'], ['Weiß hat nur diese Seite, .*', 'White is only on this side, grey is on both. Tap a name to see it in the tree.'],
  ['^(\\d+) weitere zeigen$', 'Show $1 more'], ['^(\\d+) zurücksetzen$', 'refund $1'], ['^(\\d+) insgesamt$', '$1 in total'], ['^(\\d+) gemeinsam$', '$1 shared'], ['^(\\d+) niedriger$', '$1 lower'], ['^(\\d+) offen$', '$1 open'],
  ['^(\\d+) von (\\d+) Punkten$', '$1 of $2 points'], ['^(\\d+) von (\\d+) offen$', '$1 of $2 open'], ['^(\\d+) von (\\d+) gleich$', '$1 of $2 the same'], ['^(\\d+) von (\\d+) points$', '$1 of $2 points'],
  ['^Neuer Skill: ', 'New skill: '], ['^Skill entfernt: ', 'Skill removed: '], ['^Passivbaum: (\\d+) neu', 'Passive tree: $1 new'], ['^Passivbaum: ', 'Passive tree: '], ['(\\d+) entfernt', '$1 removed'], ['(: .+) abgelegt$', '$1 taken off'], ['(: .+) angelegt$', '$1 put on'], ['(: .+) verändert$', '$1 changed'],
  ['^Ziel: ', 'Target: '], ['^Ziel von ', 'Target of '], ['^Ziel für ', 'Set as target for '], ['ist beschädigt$', 'is damaged'], ['^(.+) löschen$', 'Delete $1'], [' vom Wunsch-Build$', ' of the target build'],
  ['Daten gesichert\\. .*', 'Backup copied. Paste it under “My character” in the new app.'], ['Wiederhergestellt: (\\d+) Charaktere und (\\d+) Wunsch-Builds\\.', 'Restored: $1 characters and $2 target builds.'], ['Diese Sicherung ist beschädigt\\.', 'This backup is damaged.'],
  ['Kopiert alle Charaktere und Wunsch-Builds als Text\\. .*', 'Copies all characters and target builds as text. To restore, paste it above under “My character”.'],
  ['^(\\d+) von (\\d+) Skills hast du schon, dazu (\\d+) von (\\d+) Passivpunkten\\.', 'You already have $1 of $2 skills and $3 of $4 passive points.'], ['^(\\d+) von (\\d+) Skills hast du schon\\.', 'You already have $1 of $2 skills.'],
  ['(\\d+)-mal so hoch', '$1 times as high'], ['Effektives Leben (?=[+−\\d])', 'Effective life '], ['Leben (?=[+−\\d])', 'Life '], ['Schaden (?=[+−\\d])', 'Damage '], ['Energieschild (?=[+−\\d])', 'Energy Shield '],
  ['^\\+(\\d+) Stärke$', '+$1 Strength'], ['^\\+(\\d+) Geschick$', '+$1 Dexterity'], ['^\\+(\\d+) Intelligenz$', '+$1 Intelligence'],
  ['^(\\d+) einbauen$', '$1 to add'], ['^(\\d+) raus$', '$1 to remove'], ['^(\\d+) von (\\d+) hast du$', 'you have $1 of $2'], ['^Skill-Level ', 'Skill level '],
  ['^Aktives Vorbild von ', 'Active target of '], ['^Vorbild von ', 'Target of '],
  ['^mit Juwel ', 'with jewel '], ['^Juwel: ', 'Jewel: '], ['^, durch ', ', from '], ['^durch ', 'from '], ['(\\d+) % Qualität', '$1% quality'], ['Qualität (\\S+) %', 'Quality $1%'], ['Itemlevel ', 'Item level '], ['(\\d+) Sockel', '$1 sockets'], [', aus$', ', off'], ['\\(du: (.+?) bis (.+?)\\)', '(you: $1 to $2)'], ['\\(du: ', '(you: '],
  ['Schaden/s mit ', 'DPS with '], ['\\bNeuer ([A-Z])', 'New $1'], [' mit ([A-Z])', ' with $1'], [' leer$', ' empty'], ['^Zweitwaffe ', 'Swap weapon '], ['^Flakon ', 'Flask '], ['^Talisman ', 'Charm '], ['Wunsch-Build', 'target build']
].map(([a, b]) => [new RegExp(a, 'g'), b]);

function tr(t) {
  const k = t.trim();
  if (!k || !/[A-Za-zÄÖÜäöü]/.test(k)) return t;
  if (Object.hasOwn(WORDS, k)) return t.replace(k, () => WORDS[k]);
  let o = k;
  for (const [a, b] of PHRASES) o = o.replace(a, b);
  const m = o.match(/^([^:\d]+?)(?=: | [-–\d]| (?:of the target build|empty)$|, [a-z]| → )/);
  if (m && Object.hasOwn(WORDS, m[1])) o = WORDS[m[1]] + o.slice(m[1].length);
  return o === k ? t : t.replace(k, () => o);
}

if (LANG === 'en') {
  const ATTR = ['aria-label', 'placeholder'];
  const skip = n => n.parentElement?.closest('script,style,textarea,[data-raw]');
  const text = n => { if (skip(n)) return; const v = tr(n.data); if (v !== n.data) n.data = v; };
  const attrs = e => { for (const a of ATTR) if (e.hasAttribute(a)) { const v = e.getAttribute(a), w = tr(v); if (v !== w) e.setAttribute(a, w); } };
  const walk = n => {
    if (n.nodeType === 3) return text(n);
    if (n.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(n.tagName)) return;
    attrs(n); n.childNodes.forEach(walk);
  };
  new MutationObserver(l => { for (const m of l) m.type === 'childList' ? m.addedNodes.forEach(walk) : m.type === 'attributes' ? attrs(m.target) : text(m.target); })
    .observe(document, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  walk(document.documentElement);
}
