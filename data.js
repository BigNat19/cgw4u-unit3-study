// CGW4U Unit 3 study data: notes, glossary and quiz bank.
// Built from the Unit 3 lecture slides and the "What to Study" list.

const TOPICS = [
  {
    id: "theories",
    num: 1,
    title: "Theories of Development",
    big: "Why are some countries so much worse off than others, and why does poverty stick?",
    concepts: [
      {
        name: "Walt Rostow's Stages of Growth",
        html: `
<p><b>Walt W. Rostow</b>, an American economist, published <i>The Stages of Economic Growth: A Non-Communist Manifesto</i> in <b>1960</b>. He argued every country sits somewhere on the <b>same five-step ladder</b>, and poor countries just haven't climbed as far yet.</p>
<ol class="stages">
<li><b>Traditional society</b>: subsistence farming, barter instead of money, labour-intensive farming. <span class="eg">e.g. a village in Lesotho</span></li>
<li><b>Preconditions for take-off</b>: mining develops, more capital in farming, <b>outside funding needed</b>, some savings and investment. <span class="eg">Suriname, Togo</span></li>
<li><b>Take-off</b>: industry grows quickly, fewer farmers, farming goes commercial, cities grow. <span class="eg">Bolivia, Vietnam, Argentina, Bulgaria</span></li>
<li><b>Drive to maturity</b>: growth pays for itself, industry diversifies, technology spreads; about 50 to 60 years after take-off. <span class="eg">Canada in the 1950s–60s; Malaysia, Poland</span></li>
<li><b>High mass consumption</b>: high output, consumer goods, most jobs in services. <span class="eg">Canada today; Singapore, South Korea</span></li>
</ol>
<p><b>Population link:</b> Stage 1 high births and deaths; Stage 2 deaths fall first so population booms; Stage 3 births start to fall; Stage 4 low births, low deaths; Stage 5 very low births, population may shrink.</p>
<h4>Critiques</h4>
<ul>
<li><b>One ladder for everyone?</b> Assumes every country follows the West's path.</li>
<li><b>Same starting line?</b> Ignores colonialism, and that latecomers must compete with countries already rich.</li>
<li><b>Is mass consumption the goal?</b> Treats Western consumption as the finish line and ignores the planet's limits.</li>
<li><b>Describes, doesn't explain</b> why some countries get stuck.</li>
<li>Written during the <b>Cold War</b> as a "non-communist" model: it sold capitalism to newly independent countries.</li>
</ul>
<h4>Poverty traps</h4>
<p><b>Growth trap:</b> low income → low saving → low investment → low economic growth → low income.<br>
<b>Development trap:</b> low income → low education &amp; health care → low human capital → low productivity → low income.</p>
<p><b>Jeffrey Sachs</b> (<i>The End of Poverty</i>, 2005): a <b>"big push"</b> of outside investment can break the trap. <b>William Easterly</b> (<i>The White Man's Burden</i>, 2006): big top-down plans fail; growth comes from local problem-solvers, markets and accountable governments.</p>`
      },
      {
        name: "Jared Diamond, Guns, Germs and Steel",
        html: `
<p><b>Jared Diamond (1997)</b> argues the answer lies in <b>geography, not in people</b>. He rejects any idea that some peoples are smarter than others. This is <b>geographic determinism</b>: the physical environment (landforms, climate, resources) shapes how societies develop.</p>
<p class="chain">Geography &amp; climate → Farming &amp; tame animals → Food surpluses → Specialists &amp; states → Guns, germs &amp; steel</p>
<ul>
<li><b>Settling down</b> needs storable high-carb grains, a dry enough climate, animals docile enough to domesticate, and food surpluses so others can specialize.</li>
<li><b>East–west axis:</b> Eurasia runs east–west, so much of it shares one climate zone. Crops, animals and ideas spread easily. The Americas and Africa run <b>north–south</b> across climate zones, so farming spread slowly.</li>
<li><b>Guns:</b> surpluses fed full-time soldiers and weapon makers.</li>
<li><b>Germs:</b> living with domesticated animals gave Eurasians partial immunity (smallpox, flu, measles, plague began as animal diseases). <b>Pizarro's 168 conquistadors</b> defeated an <b>Inca army of 80,000</b>; smallpox had already swept through.</li>
<li><b>Steel:</b> dense settled societies supported specialists who developed metalworking, writing and technology.</li>
</ul>
<h4>Geography today</h4>
<p><b>Landlocked countries</b> depend on neighbours' roads, ports, peace and customs: trade is slower and costlier. <b>Hot climates</b> make physical labour harder and bring diseases like malaria, dengue and yellow fever.</p>
<h4>Critiques vs. defence</h4>
<ul>
<li>Too <b>deterministic</b>: leaves out human choices.</li>
<li>Explains the past, not the present: tropical <b>Singapore</b> and landlocked <b>Botswana</b> grew fast.</li>
<li>Same geography, different outcomes: <b>Nogales</b>, North vs. South Korea.</li>
<li>Can slide into "some places are destined to be poor."</li>
<li><b>Defence (Jeffrey Sachs):</b> geography still matters: malaria drains productivity, distance from ports raises trade costs.</li>
</ul>`
      },
      {
        name: "Inclusive vs extractive institutions (Acemoglu, Johnson & Robinson)",
        html: `
<p><b>Daron Acemoglu &amp; James Robinson</b>, <i>Why Nations Fail</i> (2012). <b>Nobel Prize in Economics 2024</b>, shared with <b>Simon Johnson</b> (together "AJR"). Their answer: <b>not geography or culture, but institutions</b> (the rules of a society).</p>
<table>
<tr><th></th><th>Inclusive</th><th>Extractive</th></tr>
<tr><td>Property</td><td>Secure rights for all citizens</td><td>Rights held by elites only</td></tr>
<tr><td>Law</td><td>Applied equally to everyone</td><td>A tool of control</td></tr>
<tr><td>Markets</td><td>Open; anyone can take part</td><td>Barriers protect the ruling class</td></tr>
<tr><td>Power</td><td>Shared; no single group dominates</td><td>Concentrated in a few hands</td></tr>
<tr><td>Innovation</td><td>Welcomed and rewarded</td><td>Blocked, because it threatens those in power</td></tr>
</table>
<p><b>Key idea:</b> "Poverty isn't fate. It's the product of political choices that shape economic institutions."</p>
<p><b>Critics:</b> Sachs and Diamond say institutions themselves grow out of geography. AJR reply that colonial history shows institutions can be transplanted.</p>
<p>Colonial example: King Leopold's Congo, cash-crop colonies and mine-to-port railways were <b>extractive institutions</b>.</p>`
      },
      {
        name: "Nogales",
        html: `
<p><b>Nogales</b> is one city split by the US–Mexico border: <b>Nogales, Arizona</b> (USA) and <b>Nogales, Sonora</b> (Mexico).</p>
<ul>
<li>Same <b>geography</b>, same climate, same <b>culture</b> and often the same families.</li>
<li>Different <b>institutions</b> (laws, property rights, policing, government services).</li>
<li>Result: very different incomes, life expectancy, schooling, roads and crime.</li>
</ul>
<p>AJR use it as a <b>natural experiment</b>: if geography and culture are the same, institutions must explain the gap. The same logic applies to <b>North vs. South Korea</b>, one country split in 1945.</p>
<p class="tip">Exam tip: Nogales is evidence <b>for institutions</b> and <b>against</b> geographic determinism (Diamond).</p>`
      },
      {
        name: "Settler mortality",
        html: `
<p>AJR's colonial-origins argument (Acemoglu, Johnson &amp; Robinson, 2001). It explains <b>why</b> colonies got different institutions.</p>
<p class="chain">Settler death rates → Did Europeans settle? → Type of institutions built → Institutions persist → Wealth today</p>
<ul>
<li>Where diseases like <b>malaria and yellow fever</b> killed many European settlers (e.g. West Africa, the "white man's grave"), colonizers <b>didn't settle</b>. They built <b>extractive</b> systems to ship out resources.</li>
<li>Where settlers survived (Canada, USA, Australia, New Zealand), they <b>settled</b> and built <b>inclusive</b> institutions (property rights, courts, voting) for themselves.</li>
<li>These institutions <b>persisted after independence</b>, so they still shape wealth today.</li>
</ul>
<p>This is "where geography and institutions meet": geography (disease) shaped which institutions developed, but it's the <b>institutions</b> that cause poverty. Both theories reject racist explanations based on intelligence.</p>`
      },
      {
        name: "Conflict and competition",
        html: `
<p><b>Balkanization</b>: a region split into many smaller, rival states.</p>
<p><b>Charles Tilly (1975):</b> "War made the state, and the state made war."</p>
<table>
<tr><th>Europe</th><th>Africa</th></tr>
<tr><td>Crowded land, scarce territory</td><td>Colonial borders frozen at independence</td></tr>
<tr><td>Constant wars between states</td><td>Few wars between states, many civil wars</td></tr>
<tr><td>States must tax, count people, build roads, run armies</td><td>States rarely reach beyond the capital</td></tr>
<tr><td>Strong, capable states</td><td>Weaker states</td></tr>
</table>
<ul>
<li>In much of Africa, colonial rule <b>blocked</b> this competition: borders and decisions were controlled from outside.</li>
<li><b>44%</b> of African national borders are <b>straight lines</b>, most drawn at the Berlin Conference (1884–85).</li>
<li>It's not that war is good: pressure from conflict can drive strong institutions. The danger is that the argument can be used to excuse violence.</li>
</ul>
<h4>Theory 4: Culture &amp; freedom</h4>
<p><b>Amartya Sen</b>, <i>Development as Freedom</i> (1999), Nobel 1998: development is the expansion of the real freedoms people have to live the lives they value. "Unfreedoms" (poverty, no school or health care, discrimination, no political voice) hold countries back. When groups such as women and girls face barriers, a country has a smaller workforce, less innovation and slower growth. Documentary: <i>Period. End of Sentence.</i> (2018).</p>`
      }
    ]
  },
  {
    id: "colonization",
    num: 2,
    title: "European Colonization of Africa",
    big: "Who drew the borders, and what institutions did they leave behind?",
    concepts: [
      {
        name: "Industrial Revolution",
        html: `
<p>The <b>Industrial Revolution</b> (late 1700s–1800s, starting in Britain) drove the push into Africa.</p>
<ul>
<li><b>Raw materials:</b> factories needed rubber, cotton, palm oil, copper, gold and diamonds.</li>
<li><b>New markets:</b> Europe needed places to sell its manufactured goods.</li>
<li><b>Tools of conquest:</b> steamships and railways reached the interior; <b>quinine</b> protected Europeans from malaria; the <b>Maxim gun</b> (machine gun) gave overwhelming firepower.</li>
</ul>
<h4>The three motives (from class)</h4>
<ul>
<li><b>Economic:</b> resources (gold, diamonds, copper, rubber, ivory).</li>
<li><b>Political:</b> race for power and prestige; colonies gave strategic locations for military bases.</li>
<li><b>Social:</b> some Europeans believed they had a moral duty to bring their culture and "civilization" to Africa.</li>
</ul>
<p>Background: from the mid-1400s to the late 1800s the <b>Transatlantic Slave Trade</b> took <b>12–15 million</b> enslaved Africans to the Americas.</p>`
      },
      {
        name: "\"White Man's Burden\"",
        html: `
<p><b>"The White Man's Burden"</b> is an <b>1899 poem by Rudyard Kipling</b>. It claimed white Europeans and Americans had a <b>duty to "civilize"</b> non-white peoples.</p>
<ul>
<li>It is the <b>social motive</b> for colonization: a racist justification that dressed up conquest as charity (the "civilizing mission").</li>
<li>It was used to justify <b>direct rule and assimilation</b> (adopting European language, religion and culture).</li>
</ul>
<p class="tip">Don't mix them up: <b>William Easterly's 2006 book</b> <i>The White Man's Burden</i> borrows the title <b>ironically</b> to criticize Western aid as top-down and paternalistic. Kipling = pro-colonial poem; Easterly = critic of big aid plans.</p>`
      },
      {
        name: "Berlin Conference",
        html: `
<p>The <b>Berlin Conference (1884–1885)</b>, hosted by German chancellor <b>Otto von Bismarck</b>, set the rules for European powers to divide Africa.</p>
<ul>
<li><b>No Africans were invited.</b></li>
<li>Claimed to be about "civilizing" the continent and officially "ending" the slave trade.</li>
<li>Powers could claim land if they showed "effective occupation."</li>
<li>It <b>carved up Africa with no concern for ethnic or tribal differences</b>, drawing straight-line borders (44% of today's borders are straight lines).</li>
<li>It began the <b>Scramble for Africa</b>.</li>
</ul>`
      },
      {
        name: "Scramble for Africa",
        html: `
<p>The <b>Scramble for Africa</b> (about 1881–1914) was the rapid race by European powers to claim African territory after the Berlin Conference.</p>
<ul>
<li>By <b>1914</b>, about <b>90%</b> of Africa was under European control.</li>
<li>Only <b>Ethiopia</b> (which defeated Italy at Adwa, 1896) and <b>Liberia</b> stayed independent.</li>
<li>Main powers: Britain, France, Belgium, Portugal, Germany, Italy, Spain.</li>
<li>Driven by the economic, political and social motives, and made possible by Industrial Revolution technology.</li>
</ul>`
      },
      {
        name: "Direct, indirect and settler rule",
        html: `
<table>
<tr><th>Type</th><th>How it worked</th><th>Who used it</th></tr>
<tr><td><b>Direct rule</b></td><td>Run centrally by European officials; African rulers removed or given little real power; pushed <b>assimilation</b> (European language, religion, culture); justified as a "civilizing mission"</td><td><b>France, Portugal</b>, Belgium in the Congo</td></tr>
<tr><td><b>Indirect rule</b></td><td>Governed <b>through existing local leaders</b>; chiefs kept some authority and enforced colonial policies. Advantages for Europe: lower cost and less resistance</td><td><b>Britain</b>, e.g. Nigeria, Uganda</td></tr>
<tr><td><b>Settler colonialism</b></td><td>Foreign settlers <b>move permanently</b> onto land already lived on by Indigenous people and take it</td><td>South Africa, Kenya, Algeria, Rhodesia (Zimbabwe)</td></tr>
</table>
<p><b>Settler legacy:</b> in <b>South Africa</b>, about <b>72% of land</b> is owned by white South Africans, who are about <b>8% of the population</b>.</p>`
      },
      {
        name: "Divide and rule",
        html: `
<p><b>Divide and rule:</b> create divisions and conflicts within African societies, then exploit them for the benefit of the colonial power. A divided population can't unite to resist.</p>
<p>Four tools from class:</p>
<ol>
<li><b>Ethnic divisions</b>: favouring one group over another.</li>
<li><b>Religious differences</b>: playing faiths against each other.</li>
<li><b>New administrative units</b>: borders and districts that split or lumped groups together.</li>
<li><b>Selective education</b>: schooling and jobs for a favoured group only.</li>
</ol>
<p>The clearest example is <b>Rwanda</b>.</p>`
      },
      {
        name: "Rwanda and the 1994 genocide",
        html: `
<p>From <b>April to June 1994</b>, about <b>800,000</b> Rwandans were killed in a state-led genocide targeting the <b>Tutsi</b>. About <b>75% of the Tutsi population</b> was killed.</p>
<h4>Divide and rule in action</h4>
<ul>
<li><b>Before colonization:</b> Hutu and Tutsi shared a language, religion and culture; the labels were social and fluid.</li>
<li><b>Hamitic myth:</b> Belgians called Tutsi a superior "foreign" race.</li>
<li><b>1920s–30s:</b> Tutsi replace Hutu chiefs; schools and jobs go mostly to Tutsi.</li>
<li><b>1933:</b> Belgian <b>ID cards</b> fix every Rwandan's ethnicity for good.</li>
<li><b>1959:</b> Belgium switches sides and backs the Hutu; thousands of Tutsi flee.</li>
<li><b>1962:</b> Independence under a Hutu-led government.</li>
<li><b>1990:</b> Tutsi refugee army (<b>RPF</b>) invades from Uganda.</li>
<li><b>April 1994:</b> the President's plane is shot down; the genocide begins. <b>ID cards were checked at roadblocks</b> to find Tutsi.</li>
</ul>
<p class="tip">Takeaway: Belgium didn't carry out the genocide, but it built the <b>categories, the myth and the tools</b>.</p>`
      },
      {
        name: "Cash crops",
        html: `
<p><b>Cash crops</b> are grown to <b>sell and export</b> (cocoa, coffee, cotton, rubber, peanuts, palm oil), not to eat.</p>
<ul>
<li>Before colonization, Africa was <b>self-sufficient in food</b>, with farming methods suited to its environment and food stored for droughts.</li>
<li>Colonial governments demanded <b>taxes paid in cash</b>, forcing farmers to grow export crops.</li>
<li>Cash crops <b>displaced food crops</b>, leading to food insecurity and famine (droughts and famines of the 1970s–80s).</li>
<li>Production met <b>Europe's needs</b>, not Africa's, and undermined women's role in subsistence farming.</li>
<li>Post-colonial governments <b>inherited</b> these patterns: economies dependent on one or two crops whose world prices rise and fall.</li>
</ul>
<p class="tip">Link to the debt trap: when coffee, copper and cocoa prices fell around 1980, cash-crop economies couldn't earn enough to pay their debts.</p>`
      },
      {
        name: "Colonial railways",
        html: `
<ul>
<li>Much colonial infrastructure was <b>not designed to benefit local people</b>.</li>
<li>Railways ran <b>from mine (or plantation) to port</b>, not between African cities.</li>
<li>Infrastructure was for <b>extraction, NOT development</b>.</li>
<li>Result: African countries were connected to Europe but not to each other, which still hurts trade inside Africa today.</li>
</ul>
<p>This is a textbook example of an <b>extractive institution</b>.</p>`
      },
      {
        name: "Patrice Lumumba",
        html: `
<p><b>Patrice Lumumba</b> was the <b>first democratically elected Prime Minister of the Congo (DRC)</b> at independence from Belgium on <b>30 June 1960</b>.</p>
<ul>
<li>In his independence-day speech he openly condemned Belgian colonial abuses.</li>
<li>He wanted Congo's resources (copper, cobalt, uranium) to benefit the Congolese.</li>
<li>When the mineral-rich <b>Katanga</b> province broke away with Belgian support, he asked the <b>USSR</b> for help. The US saw him as a Cold War threat.</li>
<li>He was overthrown in 1960 and <b>executed in January 1961</b>, with <b>Belgian</b> involvement and <b>CIA</b> plotting.</li>
<li>His removal opened the way for <b>Joseph Mobutu</b>, a Western-backed dictator (1965–1997).</li>
</ul>
<p class="tip">Lumumba shows "The New Colonialism: The Cold War": independence on paper, but outside powers still decided who ruled.</p>
<h4>The Congo: from rubber to cobalt</h4>
<p><b>King Leopold II</b> of Belgium ruled the Congo Free State as his <b>personal property</b> (1885–1908). Forced labour and rubber quotas, enforced by violence such as cutting off hands, killed an estimated <b>10 million</b> people. Today the DRC supplies <b>cobalt</b> for phones and batteries.</p>
<table>
<tr><th>Colonial DRC</th><th>Both</th><th>Post-colonial DRC</th></tr>
<tr><td>Direct political ownership (Leopold) and military; atrocities largely hidden; coercive labour (slavery)</td><td>Outside powers get rich, Congolese bear the cost; violence as a tool of extraction; global consumer demand drives the harm; Congo poor despite huge wealth; impunity</td><td>Indirect control through debt and dependency; atrocities well documented; labour "optional" but driven by poverty</td></tr>
</table>`
      }
    ]
  },
  {
    id: "neocolonialism",
    num: 3,
    title: "Neocolonialism",
    big: "Does independence on paper mean independence in practice?",
    concepts: [
      {
        name: "Neocolonialism vs colonialism",
        html: `
<p><b>Neocolonialism:</b> a country is <b>formally independent</b>, but outside powers <b>still control its economy and politics</b>. "Control without colonies." Term popularized by <b>Kwame Nkrumah</b>, Ghana's first president, in his <b>1965</b> book <i>Neo-Colonialism</i>.</p>
<p>Tools: <b>debt</b> (loans with conditions), <b>trade rules</b> written by richer countries, <b>corporations</b> owning key resources, and <b>currency and military</b> ties.</p>
<table>
<tr><th></th><th>Colonialism</th><th>Neocolonialism</th></tr>
<tr><td>Who rules?</td><td>Colonial governors and soldiers</td><td>The country's own government</td></tr>
<tr><td>How control works</td><td>Direct force and laws</td><td>Loans, conditions and trade rules</td></tr>
<tr><td>How wealth leaves</td><td>Forced labour, cash crops, mining</td><td>Debt payments, cheap exports</td></tr>
<tr><td>How visible?</td><td>Obvious</td><td>Hard to see</td></tr>
</table>
<h4>Neocolonialism beyond debt</h4>
<ul>
<li><b>Currency:</b> <b>14</b> African countries use the <b>CFA franc</b>, created by colonial France and pegged to the euro. A replacement, the <b>Eco</b>, is promised for 2027.</li>
<li><b>Military:</b> Mali, Burkina Faso and Niger expelled French troops in 2022–24, then turned to Russia.</li>
<li><b>New lenders:</b> China is now a major lender and builder in Africa. Partner or new colonizer?</li>
</ul>
<p>Reading: John Perkins, <i>Confessions of an Economic Hit Man</i>: consultants pushed huge loans on developing countries so they'd stay in debt and loyal to the US.</p>`
      },
      {
        name: "Odious debt",
        html: `
<p><b>Odious debt:</b> debt taken on by <b>dictators or officials</b> that was <b>not used for the benefit of the people</b>, yet the people are still responsible for paying it back.</p>
<p><b>Example: Mobutu (DRC/Zaire)</b></p>
<ul>
<li><b>1965–1997:</b> Mobutu rules Zaire with <b>Western support</b> during the Cold War.</li>
<li>He borrows <b>billions</b>; much is stolen or wasted.</li>
<li><b>After 1997:</b> the Congolese people <b>still owe the debt</b>. "Mobutu's debt outlived Mobutu."</li>
</ul>`
      },
      {
        name: "The debt trap (1973 to 1982)",
        html: `
<p class="tip">Your study sheet says 1973–1982; the slide timeline starts in 1971. Anchor it on the <b>1973 oil shock</b>.</p>
<ol class="stages">
<li><b>1971:</b> US ends the gold standard; the dollar falls.</li>
<li><b>1973:</b> Arab <b>oil embargo</b>; oil prices <b>quadruple</b>.</li>
<li><b>1970s:</b> Oil states deposit their profits ("petrodollars") in Western banks.</li>
<li><b>1970s:</b> Banks <b>lend cheaply</b> to developing countries, at <b>variable</b> interest rates.</li>
<li><b>1979–82:</b> The US raises interest rates to nearly <b>20%</b>.</li>
<li><b>August 1982:</b> <b>Mexico</b> announces it can't pay. Country after country follows: the <b>Third World debt crisis</b>.</li>
</ol>
<h4>Three things hit debtor countries at once</h4>
<ul>
<li><b>Interest rates soared</b>: variable-rate payments jumped overnight.</li>
<li><b>Export prices fell</b>: coffee, copper and cocoa earned less.</li>
<li><b>Global recession</b>: rich countries bought less.</li>
</ul>
<p><b>Debt went up while the money to pay it went down.</b></p>
<p><b>Debt ÷ exports:</b> two countries each owe $10B. Country A exports $20B a year (ratio 0.5, half a year of exports). Country B exports $1B a year (ratio 10, ten years of every export dollar). Cash-crop economies sit in Country B's spot.</p>
<p><b>Today:</b> developing countries owe <b>$9.4 trillion</b> (a record, 2025); <b>3.7 billion</b> people live in countries that spend more on debt interest than on health or education; <b>$436B</b> more was paid to creditors than received in new loans (2022–25).</p>`
      },
      {
        name: "IMF and World Bank",
        html: `
<p>Both were created at the <b>Bretton Woods Conference in 1944</b>.</p>
<table>
<tr><th>IMF (International Monetary Fund)</th><th>World Bank</th></tr>
<tr><td>Keeps currencies stable; gives <b>emergency loans</b> to countries that can't pay their bills</td><td>Loans money for <b>rebuilding and development projects</b>: dams, roads, power plants</td></tr>
</table>
<ul>
<li><b>Votes depend on money paid in.</b> The <b>US</b> has the largest share, enough to <b>veto</b> the IMF's biggest decisions. Borrowers have little say.</li>
<li>In the 1980s debt crisis, the IMF became the "lender of last resort," and its loans came with conditions: <b>Structural Adjustment Programs</b>.</li>
<li>Along with the US Treasury, they formed the <b>Washington Consensus</b> (see Neoliberalism).</li>
</ul>
<p><b>WTO (1995)</b> sets the rules of trade; panels settle disputes. Critique: rich countries kept subsidizing their own farmers while poorer countries were pushed to open their markets.</p>`
      },
      {
        name: "Structural Adjustment Programs (SAPs)",
        html: `
<p><b>SAPs</b> are the <b>conditions</b> the IMF and World Bank attached to loans for indebted countries in the 1980s–90s.</p>
<table>
<tr><th>Condition</th><th>Official goal</th><th>Reality for citizens</th></tr>
<tr><td>Devalue the currency</td><td>Make exports cheaper</td><td>Imported food, fuel and medicine cost more</td></tr>
<tr><td>Cut social spending</td><td>Free up money for debt</td><td>Fewer schools and clinics; new user fees</td></tr>
<tr><td>Remove subsidies</td><td>Balance the budget</td><td>Food and fuel prices jump</td></tr>
<tr><td>Privatize state companies</td><td>Efficiency and quick cash</td><td>Foreign firms buy water, power, phones</td></tr>
<tr><td>Lower trade barriers</td><td>Join the world market</td><td>Local farms can't compete with subsidized imports</td></tr>
<tr><td>Export more</td><td>Earn dollars to repay</td><td>More mining and cash crops; environmental damage</td></tr>
</table>
<h4>Privatization in action: Cochabamba, Bolivia</h4>
<ul>
<li><b>1999:</b> under World Bank pressure, the city's water system is leased to a foreign group led by US firm <b>Bechtel</b>.</li>
<li><b>Early 2000:</b> water bills rise sharply for poor families.</li>
<li><b>April 2000:</b> mass protests and strikes ("Water War") shut down the city; the contract is cancelled.</li>
</ul>
<p>Films: <i>The End of Poverty?</i>, <i>Surviving Progress</i> ("Debt Pushers").</p>`
      },
      {
        name: "Life and Debt",
        html: `
<p><i>Life and Debt</i> (2001, directed by Stephanie Black) is a documentary about <b>Jamaica</b> after independence (1962).</p>
<ul>
<li>Jamaica took <b>IMF loans</b> (from 1977) that came with <b>SAP conditions</b>: devaluation, cuts, and opening its markets.</li>
<li><b>Dairy:</b> cheap, subsidized US powdered milk flooded in and destroyed local dairy farmers.</li>
<li><b>Bananas:</b> Jamaica lost its guaranteed access to European markets after a <b>WTO</b> ruling pushed by the US on behalf of big banana companies; small Jamaican farmers couldn't compete with huge Latin American plantations.</li>
<li><b>Free trade zones</b> offered low-wage garment jobs with poor conditions and no unions.</li>
<li>Message: <b>trade rules + IMF conditions</b> combine to hurt local farmers and keep the country in debt.</li>
</ul>
<p class="tip">Good class example for any cartoon about the IMF, free trade, or debt.</p>`
      }
    ]
  },
  {
    id: "neoliberalism",
    num: 4,
    title: "Neoliberalism",
    big: "The IMF wasn't just offering loans. It was pushing a model.",
    concepts: [
      {
        name: "Core principles of neoliberalism",
        html: `
<p><b>Neoliberalism:</b> the idea that <b>markets work best with less government</b>. "Neocolonialism is the <b>how</b>. Neoliberalism is the <b>why</b>: the ideas behind the conditions."</p>
<p class="chain">Colonialism (direct control) → Neocolonialism (debt, trade, aid, corporations) → Neoliberalism (markets work best) → Consequences (race to the bottom, low wages, service cuts, inequality)</p>
<h4>Five principles</h4>
<ol>
<li><b>Free markets</b>: prices set by supply and demand.</li>
<li><b>Privatization</b>: sell public companies to private owners.</li>
<li><b>Deregulation</b>: fewer rules for business.</li>
<li><b>Less social spending</b>: smaller government budgets.</li>
<li><b>Free trade</b>: remove tariffs and quotas.</li>
</ol>
<p><b>The promise:</b> growth at the top will <b>"trickle down"</b> to everyone. "A rising tide lifts all boats." In practice, inequality (Gini index) rose in the US and globally.</p>
<h4>1980s: same recipe at home and abroad</h4>
<ul>
<li><b>At home:</b> Reaganomics (<b>Ronald Reagan</b>, US) and <b>Margaret Thatcher</b> (UK): cut spending, taxes and regulation; tighten the money supply.</li>
<li><b>Abroad: the Washington Consensus</b>: the IMF, World Bank and US Treasury (all in Washington, DC) agree on one model, delivered as <b>conditions on loans</b>. Applied first to Latin America, then Africa and Asia.</li>
</ul>
<p><b>Four new priorities:</b> low-cost labour, export production, attracting foreign companies, deregulated workplaces → leads directly to the race to the bottom.</p>`
      },
      {
        name: "The race to the bottom",
        html: `
<p>Countries <b>compete for factories</b> by offering:</p>
<ul>
<li>Lower wages</li><li>Weak labour laws</li><li>Few environmental rules</li><li>Tax breaks for multinationals</li><li>Few or no unions</li>
</ul>
<p><b>The catch:</b> if one country raises wages or safety rules, the factory can <b>move to a cheaper country</b>. So no country wants to go first.</p>
<p>Examples: fast fashion, cocoa and chocolate, coffee, sugar plantations, cobalt for phones, electronics (Foxconn), palm oil.</p>
<table>
<tr><th>Winners</th><th>Losers</th></tr>
<tr><td>Multinational corporations; wealthy consumers in the Global North; local elites</td><td>Low-wage workers; small farmers; women and children; the environment</td></tr>
</table>
<h4>The coffee game: one $3.69 jar of instant coffee</h4>
<table>
<tr><th>Role</th><th>Actual share</th></tr>
<tr><td>Farmers</td><td><b>$0.06</b></td></tr>
<tr><td>Exporters</td><td>$0.11</td></tr>
<tr><td>Shippers</td><td>$0.22</td></tr>
<tr><td>Roasters</td><td><b>$2.93</b></td></tr>
<tr><td>Retailers</td><td>$0.93</td></tr>
</table>
<p>The farmer who grew the beans gets about <b>6 cents</b>. Alternative: <b>fair trade</b> (consumers pay more so farmers get a guaranteed minimum price). Is it enough to change the system?</p>`
      },
      {
        name: "The sweatshop debate",
        html: `
<p>Are sweatshops a <b>"necessary evil"</b>?</p>
<table>
<tr><th>Argument 1: a step up</th><th>Argument 2: exploitation</th></tr>
<tr><td>
<ul>
<li>Sweatshop jobs often pay <b>more than the alternatives</b> (subsistence farming, scavenging).</li>
<li>They are a <b>stage of development</b> (Lewis's dual sector model). Countries like South Korea and Taiwan started this way.</li>
<li><b>Bangladesh:</b> garments are <b>85%</b> of exports; life expectancy rose from <b>58 to 75</b> (1990–2023); GDP per person went from <b>$95</b> at independence to <b>$2,688</b>.</li>
<li>Boycotts can cost workers their jobs.</li>
</ul></td>
<td>
<ul>
<li><b>Rana Plaza, Bangladesh, 2013:</b> a garment building with <b>visible cracks</b> collapsed and killed over 1,100 workers, who had been ordered back inside.</li>
<li>Low wages, long hours, unsafe conditions, no unions.</li>
<li>The <b>race to the bottom</b>: factories leave when wages rise, so workers may never climb the ladder.</li>
<li>Profits go to multinationals and consumers in the Global North.</li>
</ul></td></tr>
</table>
<p class="tip">"Rana Plaza and these gains are both true. How do we weigh them?" A strong answer acknowledges both sides.</p>`
      },
      {
        name: "Arthur Lewis's dual sector model",
        html: `
<p><b>Sir Arthur Lewis</b> (St. Lucian economist, <b>Nobel Prize in Economics 1979</b>) described an economy with <b>two sectors</b>: a traditional <b>agricultural</b> sector and a modern <b>manufacturing</b> (industrial) sector.</p>
<p class="chain">Farms → Factories → Profits → Growth</p>
<ol>
<li><b>Farms:</b> too many workers ("surplus labour"), very low pay.</li>
<li><b>Factories:</b> hire cheap labour from farms.</li>
<li><b>Profits:</b> reinvested in more factories (capital growth).</li>
<li><b>Growth:</b> eventually surplus workers run out, so <b>wages rise</b>.</li>
</ol>
<p><b>Key idea:</b> low wages are a <b>stage, not the end point</b>. This is the main theory used to <b>defend</b> sweatshops.</p>
<p><b>Critique:</b> does it work if factories just <b>move to the next cheapest country</b> first (race to the bottom)?</p>`
      }
    ]
  },
  {
    id: "aid",
    num: 5,
    title: "Foreign Aid",
    big: "Does aid help countries escape the trap, or tie them in tighter?",
    concepts: [
      {
        name: "Absolute vs relative poverty",
        html: `
<table>
<tr><th>Absolute poverty</th><th>Relative poverty</th></tr>
<tr><td>Not enough resources for <b>basic survival</b>: food, clean water, shelter, health care. Measured with a <b>fixed standard</b>, e.g. less than <b>$2.15 USD a day</b>. The extreme poverty aid often targets.</td>
<td>Poor <b>compared to the average</b> in your society. About <b>inequality</b>: unable to fully take part in normal life because your income is much lower than others'.</td></tr>
</table>
<p class="tip">Absolute = not enough to <b>survive</b>. Relative = not enough to <b>thrive</b> in your society.</p>`
      },
      {
        name: "Humanitarian vs development aid",
        html: `
<p><b>Foreign aid (Official Development Assistance):</b> when wealthy countries, organizations or NGOs give money, resources or expertise to lower-income countries.</p>
<table>
<tr><th>Type</th><th>Meaning</th></tr>
<tr><td><b>Humanitarian aid</b></td><td>Short-term <b>emergency</b> response: earthquakes, famines, wars</td></tr>
<tr><td><b>Development aid</b></td><td><b>Long-term</b> projects: schools, wells, health clinics</td></tr>
<tr><td><b>Bilateral aid</b></td><td>Government → government</td></tr>
<tr><td><b>Multilateral aid</b></td><td>Through institutions like the UN, World Bank, IMF</td></tr>
<tr><td><b>Tied aid</b></td><td>Must be spent on the donor country's goods or services</td></tr>
<tr><td><b>Military aid</b></td><td>Often counted as "aid" though it builds military capacity</td></tr>
</table>
<p><b>Aid is never just about giving; it's also about getting.</b> Donors give for geopolitics (supporting allies, countering rivals), economic interests, and domestic politics (supporting farm and defence industries).</p>`
      },
      {
        name: "Tied aid",
        html: `
<p><b>Tied aid:</b> money that <b>must be used to buy goods or services from the donor country</b>.</p>
<ul>
<li>Forces recipients to buy donor-country goods, often at higher prices than local or other suppliers.</li>
<li>Aid contracts often go to <b>donor-country companies</b>; a large portion of US aid is money to buy <b>US-made weapons</b>.</li>
<li>It means aid is a <b>tool of foreign policy</b> and national interest, conditional on alignment with the donor, not on the recipient's need.</li>
</ul>
<p class="tip">Ask: who benefits most, the donor or the recipient?</p>`
      },
      {
        name: "Dumping",
        html: `
<p><b>Dumping:</b> donating (or selling very cheaply) free food, clothing or products in a poorer country.</p>
<ul>
<li>Sounds helpful, but <b>local producers can't compete with free</b>, so it <b>destroys local industries</b>.</li>
<li>Creates <b>dependency</b> on outside supplies.</li>
<li><b>Haiti</b> (cheap subsidized US rice wiped out rice farmers), <b>Ghana</b> and <b>Zambia</b> (second-hand clothing and cheap imports hurt local textile and farm industries) have all been harmed.</li>
</ul>
<h4>When good intentions fail</h4>
<ul>
<li><b>Dependency:</b> governments rely on donors instead of building tax systems; citizens lose trust; local industries collapse under "charity competition."</li>
<li><b>Corruption and elite capture:</b> poorly monitored aid ends up with elites, funds prestige projects (airports, palaces), or is siphoned off by middlemen and consultants.</li>
<li>Aid can reinforce power imbalances: <b>a form of neocolonialism</b>.</li>
</ul>`
      },
      {
        name: "Dambisa Moyo, Dead Aid",
        html: `
<p><b>Dambisa Moyo</b>, a <b>Zambian-born economist</b>, wrote <i>Dead Aid</i> (2009). Her view: <b>aid is hurting Africa</b>.</p>
<ul>
<li>Aid creates <b>dependency</b>.</li>
<li>It <b>props up dictators</b>, fuels corruption and weakens local economies.</li>
<li>"Aid has made the poor poorer."</li>
<li>She supports <b>market-led growth, not charity</b>: trade, foreign investment, bonds and microfinance, and phasing out government-to-government aid.</li>
</ul>
<p>She sits on the same side as <b>William Easterly</b> (anti big top-down plans) against <b>Jeffrey Sachs</b> (big push).</p>`
      },
      {
        name: "Peter Singer",
        html: `
<p><b>Peter Singer</b>, an Australian philosopher: <b>aid is a moral obligation</b>.</p>
<ul>
<li>Wealthy individuals have a <b>responsibility to help</b>.</li>
<li><b>The "drowning child" analogy:</b> if you walked past a child drowning in a shallow pond, you'd wade in even if it ruined your expensive shoes. Distance shouldn't change our duty: if we can prevent suffering without sacrificing something of comparable importance, we should.</li>
<li>Believes <b>effective aid saves lives</b>.</li>
<li>Points to highly effective charities: <b>malaria nets, deworming, vaccinations</b>.</li>
<li>Founded the charity <b>The Life You Can Save</b> (also the title of his 2009 book). A key figure in <b>effective altruism</b>.</li>
</ul>`
      },
      {
        name: "Effective aid (GiveWell, The Life You Can Save, cash transfers)",
        html: `
<p><b>Effective aid</b> asks: which donations do the <b>most good per dollar</b>, based on evidence?</p>
<ul>
<li><b>GiveWell</b>: researches charities and recommends the most <b>cost-effective, evidence-backed</b> ones (e.g. malaria nets from the Against Malaria Foundation, malaria medicine, vitamin A, vaccination incentives).</li>
<li><b>The Life You Can Save</b>: Peter Singer's organization; recommends high-impact charities and encourages people to give a share of their income.</li>
<li><b>Cash transfers</b>: giving money <b>directly to poor households</b> (e.g. <b>GiveDirectly</b> in Kenya and Uganda). Recipients choose what they need most; studies show they invest in livestock, businesses, school and homes. It respects people's choices and cuts out middlemen.</li>
</ul>
<p>Effective aid is a response to Moyo's critique: aid can work when it's <b>measured, bottom-up and accountable</b>.</p>`
      }
    ]
  }
];

// Glossary used for flashcards. [term, definition, topicId]
const GLOSSARY = [
  ["Rostow's Stages of Growth", "Walt Rostow's 1960 model: every country climbs the same 5 steps: traditional society, preconditions for take-off, take-off, drive to maturity, high mass consumption.", "theories"],
  ["Poverty trap", "A self-reinforcing cycle (low income → low saving/investment or low health/education → low productivity → low income) that keeps a country stuck.", "theories"],
  ["Big push (Sachs)", "Jeffrey Sachs's idea in The End of Poverty (2005): a large wave of outside investment can break the poverty trap all at once.", "theories"],
  ["William Easterly", "Author of The White Man's Burden (2006): big top-down aid plans fail; growth comes from local problem-solvers and accountable governments.", "theories"],
  ["Geographic determinism", "The idea that physical environment (landforms, climate, resources) shapes how societies develop.", "theories"],
  ["Guns, Germs and Steel", "Jared Diamond (1997): Eurasia's east-west axis, crops and domestic animals gave it early food surpluses, immunity and technology. Geography, not people.", "theories"],
  ["East-west axis", "Diamond: Eurasia shares climate zones along its east-west length, so crops, animals and ideas spread easily; Africa and the Americas run north-south.", "theories"],
  ["Inclusive institutions", "Rules that give secure property rights, equal law, open markets and shared power for all citizens; they reward innovation.", "theories"],
  ["Extractive institutions", "Rules designed so a small elite takes wealth from everyone else; rights for elites only, power concentrated, innovation blocked.", "theories"],
  ["Acemoglu, Johnson & Robinson", "Economists (Why Nations Fail, 2012; Nobel 2024) who argue institutions, not geography or culture, explain why nations are rich or poor.", "theories"],
  ["Nogales", "A city split by the US-Mexico border: same geography and culture, different institutions, very different living standards.", "theories"],
  ["Settler mortality", "AJR: where disease killed many European settlers, colonizers built extractive institutions instead of settling; those institutions persisted.", "theories"],
  ["Balkanization", "A region split into many smaller, rival states; in Europe the competition pushed states to build strong institutions.", "theories"],
  ["Charles Tilly", "\"War made the state, and the state made war\" (1975): competition between European states built strong tax-collecting states.", "theories"],
  ["Amartya Sen", "Development as Freedom (1999): development is expanding people's real freedoms, not just GDP.", "theories"],
  ["Industrial Revolution", "Europe's shift to factories created demand for raw materials and markets, and gave tools (steamships, quinine, Maxim gun) to conquer Africa.", "colonization"],
  ["\"White Man's Burden\"", "Rudyard Kipling's 1899 poem claiming whites had a duty to 'civilize' others; a racist justification for imperialism.", "colonization"],
  ["Berlin Conference", "1884-85 meeting hosted by Bismarck where European powers set rules to divide Africa, with no Africans present.", "colonization"],
  ["Scramble for Africa", "The rapid European race to claim African land (c. 1881-1914); by 1914 only Ethiopia and Liberia were independent.", "colonization"],
  ["Direct rule", "Colonies run centrally by European officials, local rulers removed, assimilation pushed. France, Portugal, Belgium.", "colonization"],
  ["Indirect rule", "Colonial powers governed through existing local chiefs; cheaper, less resistance. Britain in Nigeria and Uganda.", "colonization"],
  ["Settler colonialism", "Foreign settlers move permanently onto land already lived on by Indigenous people (e.g. South Africa, Kenya).", "colonization"],
  ["Divide and rule", "Creating and exploiting divisions (ethnic, religious, administrative, educational) so colonized people can't unite.", "colonization"],
  ["Hamitic myth", "Belgian claim that Tutsi were a superior 'foreign' race; used to divide Rwandans.", "colonization"],
  ["Rwandan genocide", "April-June 1994: about 800,000 killed, about 75% of Tutsi; rooted in Belgian ethnic ID cards (1933) and divide and rule.", "colonization"],
  ["Cash crops", "Crops grown for export (cocoa, coffee, cotton); they displaced food crops and left economies dependent on world prices.", "colonization"],
  ["Colonial railways", "Built from mine to port for extraction, not to connect African communities: infrastructure for extraction, not development.", "colonization"],
  ["Patrice Lumumba", "First elected PM of independent Congo (1960); killed in 1961 with Belgian and CIA involvement, opening the way for Mobutu.", "colonization"],
  ["King Leopold II", "Belgian king who owned the Congo Free State (1885-1908); rubber quotas and atrocities killed an estimated 10 million.", "colonization"],
  ["Neocolonialism", "A country is formally independent but outside powers still control its economy and politics (Nkrumah, 1965).", "neocolonialism"],
  ["Kwame Nkrumah", "Ghana's first president; popularized 'neocolonialism' in his 1965 book Neo-Colonialism.", "neocolonialism"],
  ["Odious debt", "Debt taken on by dictators that didn't benefit the people, who must still repay it (e.g. Mobutu's Zaire).", "neocolonialism"],
  ["Joseph Mobutu", "Western-backed dictator of Zaire/DRC (1965-1997) who borrowed and stole billions: the classic odious debt case.", "neocolonialism"],
  ["Debt trap", "1970s cheap loans + 1973 oil shock + US interest rates near 20% (1979-82) + falling export prices → Mexico's 1982 default and the Third World debt crisis.", "neocolonialism"],
  ["Bretton Woods (1944)", "Conference that created the IMF and World Bank.", "neocolonialism"],
  ["IMF", "International Monetary Fund: stabilizes currencies and gives emergency loans with conditions; votes depend on money paid in (US can veto).", "neocolonialism"],
  ["World Bank", "Lends for rebuilding and development projects such as dams, roads and power plants.", "neocolonialism"],
  ["Structural Adjustment Programs (SAPs)", "IMF/World Bank loan conditions: devalue currency, cut social spending, remove subsidies, privatize, lower trade barriers, export more.", "neocolonialism"],
  ["Cochabamba Water War", "Bolivia, 2000: water privatized to a Bechtel-led group, bills soared, mass protests cancelled the contract.", "neocolonialism"],
  ["WTO", "World Trade Organization (1995): sets trade rules; critics say rich countries kept farm subsidies while poor ones had to open markets.", "neocolonialism"],
  ["Life and Debt", "2001 documentary on Jamaica: IMF conditions and trade rules flooded in cheap imports (milk) and hurt banana and dairy farmers.", "neocolonialism"],
  ["CFA franc", "Currency used by 14 African countries, created by colonial France and pegged to the euro; an example of neocolonialism.", "neocolonialism"],
  ["Neoliberalism", "The idea that markets work best with less government: free markets, privatization, deregulation, less social spending, free trade.", "neoliberalism"],
  ["Trickle-down", "Neoliberal promise that growth at the top spreads to everyone ('a rising tide lifts all boats').", "neoliberalism"],
  ["Washington Consensus", "The 1980s agreement among the IMF, World Bank and US Treasury on one neoliberal model, delivered as loan conditions.", "neoliberalism"],
  ["Race to the bottom", "Countries compete for factories with lower wages, weak labour and environmental laws, tax breaks and no unions; nobody wants to raise standards first.", "neoliberalism"],
  ["Rana Plaza", "Garment factory building in Bangladesh that collapsed in 2013 despite visible cracks, killing over 1,100 workers.", "neoliberalism"],
  ["Sweatshop debate", "Are sweatshops a 'necessary evil' and a step up (Lewis, Bangladesh's gains) or exploitation (Rana Plaza, race to the bottom)?", "neoliberalism"],
  ["Dual sector model", "Arthur Lewis (Nobel 1979): surplus farm labour moves to factories, profits are reinvested, and once surplus labour runs out wages rise.", "neoliberalism"],
  ["Fair trade", "Consumers pay a bit more so producers get a guaranteed minimum price and better conditions.", "neoliberalism"],
  ["Absolute poverty", "Not enough to survive: lacking food, water, shelter, health care; fixed line such as $2.15 a day.", "aid"],
  ["Relative poverty", "Poor compared to others in your society; not enough to fully take part (to thrive).", "aid"],
  ["Humanitarian aid", "Short-term emergency aid after disasters like earthquakes and famines.", "aid"],
  ["Development aid", "Long-term aid for projects like schools, wells and clinics.", "aid"],
  ["Bilateral vs multilateral aid", "Bilateral: government to government. Multilateral: through institutions like the UN or World Bank.", "aid"],
  ["Tied aid", "Aid that must be spent on goods or services from the donor country.", "aid"],
  ["Dumping", "Flooding a poor country with free or very cheap goods, which destroys local industries (e.g. Haiti's rice farmers).", "aid"],
  ["Dambisa Moyo", "Zambian-born economist; Dead Aid (2009): aid creates dependency, props up dictators and 'has made the poor poorer'.", "aid"],
  ["Peter Singer", "Philosopher: giving aid is a moral obligation; the drowning child analogy; founded The Life You Can Save.", "aid"],
  ["Drowning child analogy", "Singer: you'd ruin your shoes to save a drowning child, so distance shouldn't stop you saving a child far away.", "aid"],
  ["GiveWell", "Charity evaluator that recommends the most cost-effective, evidence-backed charities (e.g. malaria nets).", "aid"],
  ["The Life You Can Save", "Peter Singer's organization (and 2009 book) that promotes giving to high-impact charities.", "aid"],
  ["Cash transfers", "Giving money directly to poor households (e.g. GiveDirectly) so they choose what they need.", "aid"]
];

// Multiple choice bank. a = index of correct option.
const MC = [
  // Theories
  {t:"theories", q:"Who created the five-stage model of economic growth?", o:["Jared Diamond","Walt Rostow","Arthur Lewis","Amartya Sen"], a:1, e:"Walt W. Rostow, The Stages of Economic Growth (1960)."},
  {t:"theories", q:"Which is the correct order of Rostow's stages?", o:["Traditional society, take-off, preconditions, high mass consumption, drive to maturity","Traditional society, preconditions for take-off, take-off, drive to maturity, high mass consumption","Preconditions, traditional society, take-off, high mass consumption, drive to maturity","Take-off, traditional society, preconditions, drive to maturity, high mass consumption"], a:1, e:"Traditional → Preconditions → Take-off → Drive to maturity → High mass consumption."},
  {t:"theories", q:"In which of Rostow's stages does 'outside funding' first become necessary and mining industries develop?", o:["Traditional society","Preconditions for take-off","Drive to maturity","High mass consumption"], a:1, e:"Stage 2, Preconditions for take-off (examples: Suriname, Togo)."},
  {t:"theories", q:"A country where most jobs are in services and people buy many consumer goods is in which Rostow stage?", o:["Take-off","Drive to maturity","High mass consumption","Preconditions for take-off"], a:2, e:"Stage 5: high output, mass consumer goods, service-sector jobs (Canada, Singapore, South Korea)."},
  {t:"theories", q:"Which is a main critique of Rostow's model?", o:["It focuses too much on colonialism","It assumes all countries follow the same path the West took","It says geography decides everything","It rejects capitalism"], a:1, e:"One ladder for everyone: it assumes the Western path and ignores colonialism."},
  {t:"theories", q:"Rostow's book was subtitled 'A Non-Communist Manifesto.' Why does that matter?", o:["It was written to support the Soviet Union","It reflects Cold War goals of promoting capitalism to developing countries","It was a critique of colonialism","It was about China's development"], a:1, e:"An American economist in 1960 wanted newly independent countries to choose capitalism over communism."},
  {t:"theories", q:"In the 'growth trap,' low income leads to:", o:["High saving","Low saving, then low investment, then low growth","More foreign aid","Rapid industrialization"], a:1, e:"Low income → low saving → low investment → low growth → low income."},
  {t:"theories", q:"Jared Diamond argues that Europeans conquered other civilizations mainly because of:", o:["Superior intelligence","Geographic advantages","Better institutions","Religion"], a:1, e:"Geography, not people. Diamond rejects any idea that some peoples are smarter."},
  {t:"theories", q:"According to Diamond, why did farming spread faster across Eurasia?", o:["It had more rivers","It runs east-west, sharing climate zones","It had fewer people","It was colonized first"], a:1, e:"The east-west axis let crops and animals spread across similar climates."},
  {t:"theories", q:"Pizarro's 168 conquistadors defeated an Inca army of 80,000 largely because:", o:["The Inca had no weapons","Smallpox had already swept through the empire","The Inca surrendered","Spain sent reinforcements"], a:1, e:"Germs: Eurasian diseases devastated peoples with no immunity."},
  {t:"theories", q:"Why did Eurasians have partial immunity to diseases like smallpox and measles?", o:["Better medicine","Centuries of living with domesticated animals","Cold climates","Vaccines"], a:1, e:"Many diseases began in animals; long exposure built immunity."},
  {t:"theories", q:"Which is evidence AGAINST geographic determinism?", o:["Landlocked countries pay more for trade","Malaria lowers productivity","Nogales, Arizona and Nogales, Sonora have very different living standards","Eurasia's east-west axis"], a:2, e:"Same geography, different outcomes: points to institutions instead."},
  {t:"theories", q:"Which thinker defends geography's role today, pointing to malaria and distance from ports?", o:["Dambisa Moyo","Jeffrey Sachs","Charles Tilly","Rudyard Kipling"], a:1, e:"Jeffrey Sachs argues geography still matters (disease, trade costs)."},
  {t:"theories", q:"Why is being landlocked a challenge for development?", o:["More tourism","Trade depends on neighbours' ports, roads and peace, raising costs","Too much rainfall","Easier to defend"], a:1, e:"Landlocked countries depend on neighbours for infrastructure and access to markets."},
  {t:"theories", q:"Acemoglu, Johnson and Robinson argue nations fail mainly because of:", o:["Geography","Culture","Institutions","Climate"], a:2, e:"Why Nations Fail: institutions, not geography or culture."},
  {t:"theories", q:"Which is a feature of EXTRACTIVE institutions?", o:["Secure property rights for all","Innovation is welcomed","Power concentrated in a few hands","Markets open to everyone"], a:2, e:"Extractive: rights for elites, power concentrated, innovation blocked."},
  {t:"theories", q:"Which is a feature of INCLUSIVE institutions?", o:["Law used as a tool of control","Barriers protect the ruling class","Law applied equally to everyone","Innovation blocked"], a:2, e:"Inclusive institutions apply the law equally and open markets to all."},
  {t:"theories", q:"Why is Nogales used as an example?", o:["It shows geography decides wealth","Same geography and culture but different institutions produce different outcomes","It is the poorest city in North America","It shows the effect of colonial railways"], a:1, e:"A natural experiment supporting the institutions theory."},
  {t:"theories", q:"According to the settler mortality argument, where European settlers died in large numbers, colonizers:", o:["Built inclusive institutions","Built extractive institutions instead of settling","Left the colony immediately","Introduced democracy"], a:1, e:"High settler deaths → few settlers → extractive institutions that persisted."},
  {t:"theories", q:"In 2024 Acemoglu, Johnson and Robinson won:", o:["The Nobel Peace Prize","The Nobel Prize in Economics","A Pulitzer Prize","Nothing"], a:1, e:"The 2024 Nobel Prize in Economics."},
  {t:"theories", q:"'War made the state, and the state made war' was said by:", o:["Charles Tilly","Walt Rostow","Jared Diamond","Kwame Nkrumah"], a:0, e:"Charles Tilly (1975): competition between European states built strong states."},
  {t:"theories", q:"Balkanization refers to:", o:["A region split into many smaller rival states","Removing trade barriers","A type of indirect rule","A type of aid"], a:0, e:"Many small rival states competing, which pushed Europe to build strong institutions."},
  {t:"theories", q:"According to the conflict and competition theory, why are many African states weaker?", o:["Too many wars between states","Colonial borders were frozen and decided from outside, blocking competition","Too much foreign aid","Too much rain"], a:1, e:"Few wars between states (but many civil wars); states rarely reach beyond the capital."},
  {t:"theories", q:"About what percentage of African national borders are straight lines?", o:["10%","25%","44%","75%"], a:2, e:"44%, mostly drawn by Europeans around the Berlin Conference."},
  {t:"theories", q:"Amartya Sen defines development as:", o:["Rising GDP","Expanding the real freedoms people have","Industrialization","High mass consumption"], a:1, e:"Development as Freedom (1999)."},
  // Colonization
  {t:"colonization", q:"How did the Industrial Revolution encourage the colonization of Africa?", o:["Europe needed raw materials and new markets","Europe wanted to end slavery","Africa invited European factories","It made Europe less powerful"], a:0, e:"Factories needed rubber, cotton, copper etc., and markets for manufactured goods."},
  {t:"colonization", q:"Which technology helped Europeans survive malaria in Africa?", o:["The Maxim gun","Quinine","Steamships","The telegraph"], a:1, e:"Quinine protected against malaria; the Maxim gun gave firepower."},
  {t:"colonization", q:"'The White Man's Burden' (1899) was written by:", o:["William Easterly","Rudyard Kipling","Joseph Conrad","King Leopold II"], a:1, e:"Kipling's poem; Easterly later borrowed the title ironically for a 2006 book on aid."},
  {t:"colonization", q:"The idea of the 'White Man's Burden' is an example of which motive for colonization?", o:["Economic","Political","Social","Military"], a:2, e:"The social motive: a supposed moral duty to 'civilize' Africa."},
  {t:"colonization", q:"What was true of the Berlin Conference (1884-85)?", o:["African leaders helped draw the borders","It divided Africa with no concern for ethnic or tribal differences","It ended colonialism","It created the IMF"], a:1, e:"No Africans were present; borders ignored ethnic groups."},
  {t:"colonization", q:"Which two African countries remained independent during the Scramble for Africa?", o:["Nigeria and Kenya","Ethiopia and Liberia","Egypt and Morocco","Ghana and Rwanda"], a:1, e:"Ethiopia (defeated Italy at Adwa, 1896) and Liberia."},
  {t:"colonization", q:"Which system governed through existing local chiefs?", o:["Direct rule","Indirect rule","Settler rule","Assimilation"], a:1, e:"Indirect rule, used extensively by Britain (Nigeria, Uganda)."},
  {t:"colonization", q:"Direct rule was mainly used by:", o:["Britain","France and Portugal (and Belgium in the Congo)","Germany only","The United States"], a:1, e:"France and Portugal, and Belgium in the Congo."},
  {t:"colonization", q:"Which form of rule pushed assimilation into European language, religion and culture?", o:["Indirect rule","Direct rule","Neocolonialism","Bilateral rule"], a:1, e:"Direct rule, justified as a 'civilizing mission.'"},
  {t:"colonization", q:"An advantage of indirect rule for the colonizer was:", o:["Higher cost","Lower cost of administration and less resistance","More European settlers","Full assimilation"], a:1, e:"Local leaders acted as intermediaries, so it was cheaper with less resistance."},
  {t:"colonization", q:"Settler colonialism is when:", o:["Colonizers rule through local chiefs","Foreign settlers move permanently onto land already lived on by Indigenous people","A country is controlled through debt","Aid is tied to donor goods"], a:1, e:"Example: South Africa, Kenya, Algeria."},
  {t:"colonization", q:"In South Africa today, about what share of land is owned by white South Africans, who are about 8% of the population?", o:["20%","45%","72%","90%"], a:2, e:"About 72%: a legacy of settler colonialism."},
  {t:"colonization", q:"Which is NOT one of the four 'divide and rule' tools from class?", o:["Ethnic divisions","Selective education","New administrative units","Structural adjustment"], a:3, e:"The four: ethnic divisions, religious differences, administrative units, selective education."},
  {t:"colonization", q:"In 1933 Belgium introduced what in Rwanda?", o:["Elections","ID cards fixing every Rwandan's ethnicity","Cash crops","Free trade"], a:1, e:"ID cards: later checked at roadblocks during the 1994 genocide."},
  {t:"colonization", q:"Before colonization, Hutu and Tutsi:", o:["Spoke different languages","Shared a language, religion and culture; the labels were social and fluid","Lived in different countries","Were enemies for centuries"], a:1, e:"The labels became fixed and racialized under Belgian rule."},
  {t:"colonization", q:"The 'Hamitic myth' claimed that:", o:["Hutu were the original rulers","Tutsi were a superior 'foreign' race","Africans had no history","Europeans came from Africa"], a:1, e:"Belgians used it to justify favouring Tutsi."},
  {t:"colonization", q:"In 1959 Belgium:", o:["Left Rwanda","Switched sides and backed the Hutu","Banned ID cards","Started the RPF"], a:1, e:"Thousands of Tutsi fled; independence came in 1962 under a Hutu-led government."},
  {t:"colonization", q:"About how many people were killed in the 1994 Rwandan genocide?", o:["80,000","200,000","800,000","8 million"], a:2, e:"About 800,000 in roughly 100 days (April-June 1994), about 75% of Tutsi."},
  {t:"colonization", q:"What is the main takeaway about Belgium's role in the Rwandan genocide?", o:["Belgium carried out the killing","Belgium built the categories, the myth and the tools","Belgium had no connection","Belgium stopped the genocide"], a:1, e:"Divide and rule created the conditions decades earlier."},
  {t:"colonization", q:"How did cash crops affect African societies?", o:["They increased food security","They displaced food crops and made economies depend on exports","They ended taxes","They were grown mainly for local use"], a:1, e:"Grown for Europe's needs and to pay colonial taxes; food crops were displaced."},
  {t:"colonization", q:"Why did many African farmers start growing cash crops under colonial rule?", o:["They earned huge profits","Colonial governments demanded taxes paid in cash","Cash crops were easier to eat","Food crops were banned by the UN"], a:1, e:"Cash taxes forced farmers to grow export crops."},
  {t:"colonization", q:"Colonial railways in Africa were mostly built:", o:["Between major African cities","From mines to ports","For tourism","By African governments"], a:1, e:"Infrastructure for extraction, NOT development."},
  {t:"colonization", q:"Patrice Lumumba was:", o:["The dictator who ruled Zaire for 32 years","The first elected Prime Minister of the independent Congo","A Belgian king","Ghana's first president"], a:1, e:"Elected in 1960, killed in 1961 with Belgian and CIA involvement."},
  {t:"colonization", q:"Lumumba's overthrow and death led to the rise of:", o:["Kwame Nkrumah","Joseph Mobutu","Nelson Mandela","King Leopold II"], a:1, e:"Mobutu, a Western-backed Cold War ally, ruled 1965-1997."},
  {t:"colonization", q:"Why was Lumumba seen as a threat by Western powers?", o:["He wanted to give the Congo back to Belgium","He wanted Congo's resources to benefit the Congolese and sought Soviet help","He supported the IMF","He was a European settler"], a:1, e:"Cold War fears and control over Congo's minerals."},
  {t:"colonization", q:"King Leopold II's Congo Free State is known for:", o:["Building schools","Forced rubber collection and atrocities","Peaceful indirect rule","Fair trade"], a:1, e:"Rubber quotas enforced with violence; an estimated 10 million died."},
  {t:"colonization", q:"After WWII, decolonization happened partly because:", o:["Europe wanted more colonies","Fighting fascism made imperialism seem hypocritical, and colonized peoples pushed for independence","The IMF demanded it","Colonies became unprofitable overnight"], a:1, e:"Political and military agitation, plus new conversations about democracy."},
  // Neocolonialism
  {t:"neocolonialism", q:"Neocolonialism is best defined as:", o:["Direct rule by colonial governors","Formal independence, but outside powers still control the economy and politics","A theory that markets work best","Aid for emergencies"], a:1, e:"Control without colonies."},
  {t:"neocolonialism", q:"Who popularized the term 'neocolonialism'?", o:["Kwame Nkrumah","Patrice Lumumba","Dambisa Moyo","Walt Rostow"], a:0, e:"Ghana's first president, in his 1965 book Neo-Colonialism."},
  {t:"neocolonialism", q:"Under neocolonialism, how does wealth mainly leave a country?", o:["Forced labour","Debt payments and cheap exports","Military conquest","Settler land grabs"], a:1, e:"Colonialism used forced labour; neocolonialism uses debt and trade."},
  {t:"neocolonialism", q:"Compared to colonialism, neocolonialism is:", o:["More visible","Hard to see","Run by colonial governors","Based on direct force"], a:1, e:"The country's own government rules, so control is hidden."},
  {t:"neocolonialism", q:"Odious debt is:", o:["Debt used to build schools","Debt taken on by dictators that didn't benefit the people, but which the people must still repay","Debt forgiven by the IMF","Debt from buying weapons"], a:1, e:"Example: Mobutu's debts in Zaire/DRC."},
  {t:"neocolonialism", q:"Which leader is the class example of odious debt?", o:["Patrice Lumumba","Joseph Mobutu","Margaret Thatcher","Kwame Nkrumah"], a:1, e:"Mobutu borrowed billions with Western support; much was stolen. The debt outlived him."},
  {t:"neocolonialism", q:"The IMF and World Bank were created at:", o:["The Berlin Conference, 1884","Bretton Woods, 1944","The WTO, 1995","Washington, 1982"], a:1, e:"Bretton Woods Conference, 1944."},
  {t:"neocolonialism", q:"How are votes decided at the IMF?", o:["One country, one vote","By population","By money paid in, so the US can veto major decisions","By the UN Security Council"], a:2, e:"Borrowers have little say."},
  {t:"neocolonialism", q:"What is the World Bank's main role?", o:["Printing money","Lending for development projects like dams, roads and power plants","Setting trade rules","Running elections"], a:1, e:"The IMF handles currencies and emergency loans; the World Bank funds projects."},
  {t:"neocolonialism", q:"What happened in 1973 that helped build the debt trap?", o:["The US left the gold standard","The Arab oil embargo quadrupled oil prices","Mexico defaulted","The WTO was created"], a:1, e:"Oil states then deposited 'petrodollars' in Western banks, which lent them out."},
  {t:"neocolonialism", q:"What did the US do in 1979-82 that turned debt into a crisis?", o:["Forgave all loans","Raised interest rates to nearly 20%","Banned imports","Joined the WTO"], a:1, e:"Variable-rate loans meant payments jumped overnight."},
  {t:"neocolonialism", q:"Which country's 1982 announcement that it couldn't pay began the Third World debt crisis?", o:["Brazil","Mexico","Jamaica","Zaire"], a:1, e:"August 1982: Mexico, then country after country followed."},
  {t:"neocolonialism", q:"Which three things hit debtor countries at once around 1980?", o:["Rising aid, falling oil, more exports","Soaring interest rates, falling export prices, global recession","Peace, growth, low interest","Independence, elections, new currencies"], a:1, e:"Debt went up while the money to pay it went down."},
  {t:"neocolonialism", q:"Two countries each owe $10B. Country B exports only $1B a year. Its debt-to-exports ratio is:", o:["0.1","0.5","1","10"], a:3, e:"$10B ÷ $1B = 10: it would need ten years of every export dollar."},
  {t:"neocolonialism", q:"Structural Adjustment Programs (SAPs) are:", o:["Emergency food aid","Conditions attached to IMF/World Bank loans","Fair trade rules","Colonial land laws"], a:1, e:"Devalue, cut social spending, remove subsidies, privatize, lower trade barriers, export more."},
  {t:"neocolonialism", q:"Which is NOT a typical SAP condition?", o:["Privatize state companies","Cut social spending","Raise tariffs to protect local farmers","Devalue the currency"], a:2, e:"SAPs LOWERED trade barriers."},
  {t:"neocolonialism", q:"Devaluing a country's currency under a SAP usually meant that for citizens:", o:["Imports like food, fuel and medicine cost more","Wages doubled","Schools became free","Exports were banned"], a:0, e:"Official goal: cheaper exports. Reality: costlier imports."},
  {t:"neocolonialism", q:"What happened in Cochabamba, Bolivia in 2000?", o:["A dam was built","Water was privatized, bills rose sharply, and mass protests cancelled the contract","The IMF forgave Bolivia's debt","A sweatshop collapsed"], a:1, e:"The Water War against the Bechtel-led consortium."},
  {t:"neocolonialism", q:"Life and Debt is a documentary about:", o:["Rwanda","Jamaica","Bangladesh","The DRC"], a:1, e:"How IMF conditions and trade rules hurt Jamaica's farmers."},
  {t:"neocolonialism", q:"In Life and Debt, what hurt Jamaica's dairy farmers?", o:["Drought","Cheap subsidized powdered milk imported from the US","A cattle disease","Government ownership"], a:1, e:"Opened markets let subsidized imports undercut local producers."},
  {t:"neocolonialism", q:"The main critique of the WTO from class is that:", o:["It has no rules","Rich countries kept subsidizing their own farmers while poor countries had to open their markets","It only helps poor countries","It prints money"], a:1, e:"A double standard in trade rules."},
  {t:"neocolonialism", q:"The CFA franc is an example of neocolonialism because:", o:["It was created by colonial France and is still pegged to the euro","It is used only in Asia","It was made by the IMF","It is a cryptocurrency"], a:0, e:"14 African countries use it; the Eco is promised as a replacement."},
  // Neoliberalism
  {t:"neoliberalism", q:"Neoliberalism is the belief that:", o:["Governments should own all industries","Markets work best with less government","Aid should be tied","Colonies should be restored"], a:1, e:"Free markets, privatization, deregulation, less social spending, free trade."},
  {t:"neoliberalism", q:"Which is NOT a core principle of neoliberalism?", o:["Deregulation","Privatization","Nationalizing industries","Free trade"], a:2, e:"Nationalizing (government takeover) is the opposite."},
  {t:"neoliberalism", q:"'A rising tide lifts all boats' describes the neoliberal promise of:", o:["Fair trade","Trickle-down growth","Tied aid","Settler rule"], a:1, e:"Growth at the top will trickle down to everyone."},
  {t:"neoliberalism", q:"The Washington Consensus was an agreement among:", o:["The UN, WTO and NATO","The IMF, World Bank and US Treasury","Reagan and Thatcher only","African leaders"], a:1, e:"One neoliberal model delivered as loan conditions."},
  {t:"neoliberalism", q:"Which leaders brought neoliberalism 'home' in the 1980s?", o:["Nkrumah and Lumumba","Ronald Reagan and Margaret Thatcher","Kipling and Leopold","Sachs and Easterly"], a:1, e:"Reaganomics in the US and Thatcher in the UK."},
  {t:"neoliberalism", q:"'Neocolonialism is the how. Neoliberalism is the ___.'", o:["when","why","who","where"], a:1, e:"Neoliberalism is the set of ideas behind the loan conditions."},
  {t:"neoliberalism", q:"The race to the bottom is when:", o:["Countries compete to raise wages","Countries compete for factories by lowering wages, standards and taxes","Rich countries give more aid","Colonial powers race for land"], a:1, e:"If one country raises standards, the factory moves to a cheaper country."},
  {t:"neoliberalism", q:"Why does no country want to 'go first' in raising wages or safety rules?", o:["It's illegal under WTO rules","Factories could move to a cheaper country","The IMF forbids it","Workers don't want higher wages"], a:1, e:"That's the catch in the race to the bottom."},
  {t:"neoliberalism", q:"In the coffee game, how much of a $3.69 jar does the farmer get?", o:["$0.06","$0.22","$0.93","$2.93"], a:0, e:"About 6 cents. Roasters get $2.93."},
  {t:"neoliberalism", q:"In the coffee game, who gets the largest share?", o:["Farmers","Shippers","Roasters","Exporters"], a:2, e:"Roasters: $2.93 of $3.69."},
  {t:"neoliberalism", q:"Who are the WINNERS of the race to the bottom?", o:["Small farmers","Low-wage workers","Multinational corporations and wealthy Global North consumers","The environment"], a:2, e:"Plus local elites. Losers: workers, small farmers, women and children, the environment."},
  {t:"neoliberalism", q:"Rana Plaza (2013) was:", o:["A fair trade cooperative","A Bangladesh garment building that collapsed despite visible cracks","A World Bank dam","A Rwandan refugee camp"], a:1, e:"Over 1,100 workers were killed: key evidence against sweatshops."},
  {t:"neoliberalism", q:"Arthur Lewis's dual sector model says:", o:["Low wages are a stage, not the end point","Sweatshops should be banned","Geography determines wealth","Aid creates dependency"], a:0, e:"Surplus farm labour → factories → reinvested profits → growth and rising wages."},
  {t:"neoliberalism", q:"In Lewis's model, the two sectors are:", o:["Public and private","Agricultural (traditional) and manufacturing (modern)","Rich and poor countries","Import and export"], a:1, e:"Surplus labour moves from farms to factories."},
  {t:"neoliberalism", q:"In the dual sector model, why do wages eventually rise?", o:["The government raises them","The surplus farm workers run out","Unions strike","Aid pays them"], a:1, e:"Once surplus labour is used up, factories must compete for workers."},
  {t:"neoliberalism", q:"What is the main critique of using Lewis's model to defend sweatshops?", o:["Lewis never won a Nobel","Factories may move to the next cheapest country before wages rise","Farms have too few workers","It only applies to Europe"], a:1, e:"The race to the bottom can stop the ladder from working."},
  {t:"neoliberalism", q:"Lewis won the Nobel Prize in Economics in:", o:["1960","1979","1998","2024"], a:1, e:"1979. (Sen: 1998; AJR: 2024.)"},
  {t:"neoliberalism", q:"Which is evidence used to argue Bangladesh is a sweatshop 'success story'?", o:["Rana Plaza","Life expectancy rose from 58 to 75 and GDP per person from $95 to $2,688","Garments are 5% of exports","Wages fell"], a:1, e:"Garments are 85% of exports. Both Rana Plaza and these gains are true."},
  // Aid
  {t:"aid", q:"Absolute poverty is:", o:["Being poorer than your neighbours","Not having enough resources to meet basic survival needs","Earning below the national average","Owning no car"], a:1, e:"Measured by a fixed line such as $2.15 USD a day."},
  {t:"aid", q:"Relative poverty is:", o:["Living on under $2.15 a day","Being poor compared to the average standard of living in your society","Having no food","Living in a war zone"], a:1, e:"Not enough to thrive in your society: about inequality."},
  {t:"aid", q:"Sending food and tents after an earthquake is:", o:["Development aid","Humanitarian aid","Tied aid","Military aid"], a:1, e:"Humanitarian = emergency response."},
  {t:"aid", q:"Funding a 10-year project to build schools and wells is:", o:["Humanitarian aid","Development aid","Dumping","Odious debt"], a:1, e:"Development = long-term projects."},
  {t:"aid", q:"Tied aid is:", o:["Aid that must be spent on goods or services from the donor country","Aid tied to a disaster","Aid given through the UN","Aid that is forgiven"], a:0, e:"It often benefits the donor's companies."},
  {t:"aid", q:"Aid given through institutions like the UN or World Bank is:", o:["Bilateral","Multilateral","Tied","Humanitarian"], a:1, e:"Bilateral = government to government."},
  {t:"aid", q:"Dumping harms poor countries because:", o:["It's too expensive","Free or cheap goods destroy local industries and create dependency","It raises local wages","It's illegal"], a:1, e:"Haiti, Ghana and Zambia have been harmed."},
  {t:"aid", q:"Dambisa Moyo's book is called:", o:["The End of Poverty","Dead Aid","The Life You Can Save","Why Nations Fail"], a:1, e:"Dead Aid (2009)."},
  {t:"aid", q:"Dambisa Moyo argues that:", o:["Aid is a moral obligation","Aid creates dependency, props up dictators and 'has made the poor poorer'","Aid should be doubled","Geography causes poverty"], a:1, e:"She supports market-led growth, not charity."},
  {t:"aid", q:"Peter Singer is famous for which analogy?", o:["The rising tide","The drowning child","The poverty ladder","The coffee game"], a:1, e:"If you'd ruin your shoes to save a drowning child nearby, distance shouldn't change your duty."},
  {t:"aid", q:"Peter Singer argues that:", o:["Aid hurts Africa","Wealthy people have a moral obligation to give, and effective aid saves lives","Only governments should give aid","Aid should be tied"], a:1, e:"He points to malaria nets, deworming and vaccinations."},
  {t:"aid", q:"GiveWell is:", o:["A UN agency","A charity evaluator that recommends cost-effective, evidence-backed charities","An IMF program","A fair trade label"], a:1, e:"Part of the effective aid / effective altruism movement."},
  {t:"aid", q:"Giving money directly to poor households so they can choose how to spend it is called:", o:["Tied aid","Dumping","Cash transfers","Structural adjustment"], a:2, e:"e.g. GiveDirectly in Kenya and Uganda."},
  {t:"aid", q:"Which organization was founded by Peter Singer?", o:["GiveWell","The Life You Can Save","The World Bank","Oxfam"], a:1, e:"Also the title of his 2009 book."},
  {t:"aid", q:"Which statement best reflects the class idea 'Aid is never just about giving'?", o:["Donors give purely out of generosity","Aid is often a tool of foreign policy, economic interests and domestic politics","Aid is always wasted","Aid only goes to allies"], a:1, e:"Who benefits most: the donor or the recipient?"},
  {t:"aid", q:"Elite capture of aid means:", o:["Aid reaches the poorest people","Poorly monitored aid ends up with government elites or middlemen","Aid is tied to donor goods","Aid builds wells"], a:1, e:"It can fund prestige projects like airports and palaces."},
  {t:"aid", q:"Which pair holds OPPOSITE views on aid?", o:["Moyo and Easterly","Moyo and Singer","Sachs and Singer","Kipling and Rostow"], a:1, e:"Moyo: aid hurts. Singer: aid is a moral obligation."},
  {t:"aid", q:"William Easterly's 2006 book 'The White Man's Burden' argues:", o:["Colonialism was a duty","Big top-down aid plans keep failing","Aid should be increased with a big push","Geography explains poverty"], a:1, e:"Not to be confused with Kipling's 1899 pro-imperial poem."}
];

// Matching sets: 5 pairs each, like the test.
const MATCH_SETS = [
  { title: "Thinkers and their ideas", pairs: [
    ["Walt Rostow","Five stages of economic growth"],
    ["Jared Diamond","Guns, Germs and Steel: geography gave Eurasia an early advantage"],
    ["Acemoglu, Johnson & Robinson","Inclusive vs extractive institutions"],
    ["Arthur Lewis","Dual sector model: surplus farm labour moves to factories"],
    ["Dambisa Moyo","Dead Aid: aid creates dependency"]]},
  { title: "More thinkers", pairs: [
    ["Peter Singer","The drowning child: giving is a moral obligation"],
    ["Kwame Nkrumah","Popularized the term neocolonialism (1965)"],
    ["Charles Tilly","War made the state, and the state made war"],
    ["Jeffrey Sachs","A big push of outside investment can break the poverty trap"],
    ["Rudyard Kipling","The White Man's Burden (1899)"]]},
  { title: "Forms of colonial rule", pairs: [
    ["Direct rule","Run by European officials; assimilation pushed (France, Portugal)"],
    ["Indirect rule","Governed through local chiefs (Britain in Nigeria)"],
    ["Settler colonialism","Settlers permanently take Indigenous land (South Africa)"],
    ["Divide and rule","Exploiting ethnic and religious divisions so people can't unite"],
    ["Neocolonialism","Formal independence but control through debt and trade"]]},
  { title: "Types of aid and poverty", pairs: [
    ["Humanitarian aid","Emergency response to earthquakes and famines"],
    ["Development aid","Long-term projects such as schools and wells"],
    ["Tied aid","Must be spent on the donor country's goods"],
    ["Dumping","Free goods that destroy local industries"],
    ["Absolute poverty","Not enough to survive, e.g. under $2.15 a day"]]},
  { title: "Debt and neoliberalism", pairs: [
    ["Odious debt","Dictator's debt that citizens must still repay"],
    ["Structural Adjustment Programs","IMF loan conditions such as privatizing and cutting spending"],
    ["Race to the bottom","Countries compete for factories by lowering wages and standards"],
    ["Washington Consensus","IMF, World Bank and US Treasury agree on one neoliberal model"],
    ["Bretton Woods","1944 conference that created the IMF and World Bank"]]},
  { title: "Events and examples", pairs: [
    ["Nogales","One city, two institutions, very different living standards"],
    ["Rana Plaza","2013 Bangladesh factory collapse"],
    ["Cochabamba","2000 protests against water privatization in Bolivia"],
    ["Life and Debt","Documentary on IMF conditions in Jamaica"],
    ["Berlin Conference","1884-85 meeting where Europe divided Africa"]]},
  { title: "The Congo and Rwanda", pairs: [
    ["King Leopold II","Owned the Congo Free State; rubber quotas and atrocities"],
    ["Patrice Lumumba","First elected PM of Congo, killed in 1961"],
    ["Joseph Mobutu","Western-backed dictator; odious debt"],
    ["1933 ID cards","Fixed every Rwandan's ethnicity"],
    ["Hamitic myth","Claimed Tutsi were a superior foreign race"]]}
];

// Flowchart labeling drills. Each box is a label; blanks are the indices the student fills.
const FLOWS = [
  { title: "Rostow's Stages of Growth", note: "Stage 1 → Stage 5", steps: ["Traditional society","Preconditions for take-off","Take-off","Drive to maturity","High mass consumption"], blanks:[0,1,2,3,4], decoys:["Industrial revolution","Development trap"] },
  { title: "The growth trap (poverty trap)", note: "A cycle: the last box leads back to the first", cycle:true, steps: ["Low income","Low saving","Low investment","Low economic growth"], blanks:[1,2,3], decoys:["Low human capital","High productivity"] },
  { title: "The development trap (poverty trap)", note: "A cycle: the last box leads back to the first", cycle:true, steps: ["Low income","Low education & health care","Low human capital","Low productivity"], blanks:[1,2,3], decoys:["Low saving","Low investment"] },
  { title: "How the debt trap was built", note: "1971 → 1982", steps: ["1971: US ends the gold standard","1973: Oil embargo, oil prices quadruple","1970s: Oil states deposit profits in Western banks","1970s: Banks lend cheaply to developing countries","1979–82: US raises interest rates to nearly 20%","1982: Mexico can't pay; debt crisis"], blanks:[1,2,3,4,5], decoys:["1944: Bretton Woods","1995: WTO created"] },
  { title: "From colonialism to the race to the bottom", note: "Each stage leads to the next", steps: ["Colonialism: direct political control","Neocolonialism: control through debt, trade, aid and corporations","Neoliberalism: markets work best with less government","Consequences: race to the bottom, low wages, service cuts, inequality"], blanks:[0,1,2,3], decoys:["Decolonization: full independence","Settler rule: land taken by settlers"] },
  { title: "Lewis's dual sector model", note: "Farms → Growth", steps: ["Farms: too many workers, very low pay","Factories: hire cheap labour from farms","Profits: reinvested in more factories","Growth: surplus workers run out, so wages rise"], blanks:[0,1,2,3], decoys:["Aid: donors fund factories","Dumping: cheap imports"] },
  { title: "Diamond: Guns, Germs and Steel", note: "Geography → Conquest", steps: ["Geography & climate","Farming & tame animals","Food surpluses","Specialists & states","Guns, germs & steel"], blanks:[1,2,3,4], decoys:["Inclusive institutions","Higher intelligence"] },
  { title: "Settler mortality (AJR)", note: "Colonial disease → today's wealth", steps: ["Settler death rates (disease)","Whether Europeans settled","Type of institutions built","Institutions persist after independence","Wealth or poverty today"], blanks:[1,2,3,4], decoys:["East-west axis","Trickle-down growth"] },
  { title: "Rwanda: from colonial policy to genocide", note: "In time order", steps: ["Hamitic myth: Tutsi called a superior race","1933: ID cards fix ethnicity","1959: Belgium switches to back the Hutu","1962: Independence under Hutu-led government","1990: RPF invades from Uganda","1994: Genocide; ID cards checked at roadblocks"], blanks:[1,2,3,4,5], decoys:["1884: Berlin Conference","1961: Lumumba killed"] },
  { title: "The SAP cycle", note: "How a loan became control", steps: ["Country can't pay its debts","IMF offers a rescue loan","Conditions: devalue, cut spending, privatize, open trade","Prices rise, services cut, local farms hurt","More exports of cash crops to repay"], blanks:[1,2,3,4], decoys:["Debt is forgiven","Wages rise"] }
];

// Political cartoon practice. Described in words (the test will show real cartoons).
const CARTOONS = [
  {
    title: "The Loan Shark",
    desc: "A man in a suit labelled <b>IMF</b> leans over a thin farmer labelled <b>Developing Nation</b>. He hands over a bag of money with a long chain attached. The chain is padlocked to the farmer's ankle and links to signs reading <b>\"Cut schools\"</b>, <b>\"Sell your water\"</b> and <b>\"Grow more coffee.\"</b> The caption reads: <i>\"Don't worry, it's a rescue.\"</i>",
    q: "Explain the cartoonist's message. Use at least two specific examples from class.",
    points: ["Identifies the IMF loan as a tool of control (neocolonialism / debt trap)","Names Structural Adjustment Programs and their conditions (cut social spending, privatize, export more)","Uses a class example: Cochabamba water privatization (Bolivia 2000), Jamaica in Life and Debt, or the 1982 debt crisis","Explains the irony of the caption: the 'rescue' keeps the country trapped","Mentions voting power: the US can veto IMF decisions, borrowers have little say"],
    model: "The cartoon argues that IMF loans aren't really a rescue but a chain that keeps poor countries under outside control: neocolonialism. The chain links to Structural Adjustment Program conditions. 'Sell your water' recalls Cochabamba, Bolivia, where World Bank pressure led to water being leased to a Bechtel-led group in 1999; bills soared and mass protests cancelled the contract in 2000. 'Grow more coffee' shows the push to export more cash crops to earn dollars, even as coffee prices fall, as in the 1980s debt crisis. In Life and Debt, Jamaica's IMF conditions opened its markets so cheap US milk ruined local dairy farmers. The country is independent on paper but controlled in practice."
  },
  {
    title: "Carving the Cake",
    desc: "Men in 19th-century European uniforms sit around a table with a large cake shaped like <b>Africa</b>. Each holds a knife labelled with a flag: <b>Britain, France, Belgium, Portugal, Germany</b>. They cut along straight ruler lines. African people stand outside the window, looking in. A sign on the wall says <b>\"Berlin, 1884.\"</b>",
    q: "Explain the cartoonist's message. Use at least two specific examples from class.",
    points: ["Identifies the Berlin Conference (1884-85) and the Scramble for Africa","Notes no Africans were present (people outside the window)","Straight-line borders ignored ethnic groups: 44% of borders are straight lines","Links to a consequence: divide and rule, Rwanda, weak states (Tilly), or ethnic conflict","Names motives: Industrial Revolution need for resources; political prestige; 'White Man's Burden'"],
    model: "The cartoon criticizes the Berlin Conference of 1884-85, where European powers divided Africa among themselves as if it were a cake to be shared. The Africans outside the window show that no Africans were invited or consulted. The straight ruler lines show how borders were drawn with no concern for ethnic or tribal differences: 44% of African borders today are straight lines. This began the Scramble for Africa: by 1914 only Ethiopia and Liberia remained independent. The motives were economic (the Industrial Revolution's demand for rubber, copper and gold) and political prestige, justified by the 'White Man's Burden.' The legacy includes divide and rule, as in Rwanda, where Belgium's ID cards and favouritism toward Tutsi helped lay the groundwork for the 1994 genocide."
  },
  {
    title: "The Race to the Bottom",
    desc: "Several runners labelled <b>Bangladesh, Vietnam, Cambodia, Ethiopia</b> race downhill on a staircase. Each step is labelled <b>\"Lower wages,\" \"No unions,\" \"Tax breaks,\" \"Fewer safety rules.\"</b> At the bottom, a fat man in a suit labelled <b>Multinational Corporation</b> holds a trophy marked <b>\"New Factory.\"</b> In the background, a cracked building sags.",
    q: "Explain the cartoonist's message. Use at least two specific examples from class.",
    points: ["Defines the race to the bottom: competing for factories by lowering standards","Explains why no country goes first: the factory can move","Uses Rana Plaza (2013): the cracked building","Identifies winners (multinationals, Global North consumers, local elites) and losers (workers, women, environment)","Connects to neoliberalism or the coffee game ($0.06 of $3.69), or gives the other side (Lewis, Bangladesh's gains)"],
    model: "The cartoon criticizes the race to the bottom created by neoliberal globalization. Poor countries compete to attract factories by offering lower wages, no unions, tax breaks and weaker safety rules, and the multinational corporation is the real winner. No country wants to raise standards first, because the factory can just move. The cracked building refers to Rana Plaza in Bangladesh, which collapsed in 2013 after workers were sent back into a building with visible cracks, killing over 1,100 people. The coffee game shows the same pattern: of a $3.69 jar of coffee, the farmer gets about 6 cents while roasters get $2.93. Some argue, using Arthur Lewis's dual sector model, that low wages are just a stage (Bangladesh's life expectancy rose from 58 to 75), but the cartoon suggests the race keeps workers at the bottom."
  },
  {
    title: "Help That Hurts",
    desc: "A cargo ship labelled <b>FOOD AID</b> pours sacks of free rice onto a dock. Behind it, a local farmer stands in an empty market stall with a sign: <b>\"Local rice: no buyers.\"</b> On the ship's deck, a donor waves a flag reading <b>\"Made in USA, bought with your aid dollars.\"</b>",
    q: "Explain the cartoonist's message. Use at least two specific examples from class.",
    points: ["Identifies dumping: free goods destroy local industries","Identifies tied aid: aid spent on donor-country goods","Gives a class example: Haiti's rice farmers, or Ghana/Zambia","Explains dependency, linking to Dambisa Moyo's Dead Aid","Balances with effective aid (Singer, GiveWell, cash transfers) or the idea that aid serves the donor"],
    model: "The cartoon argues that some foreign aid hurts the people it claims to help. The free rice is dumping: local farmers can't compete with free, so their industry collapses and the country becomes dependent on outside food, as happened to Haiti's rice farmers, and to industries in Ghana and Zambia. The flag shows tied aid: the money must be spent on the donor country's goods, so the donor's farmers and companies benefit most. This supports Dambisa Moyo's argument in Dead Aid that aid creates dependency and 'has made the poor poorer.' Peter Singer would reply that aid is a moral obligation, but it must be effective, such as malaria nets recommended by GiveWell or cash transfers that let local people buy from local farmers."
  },
  {
    title: "Same Mine, New Owner",
    desc: "Two panels. Left, labelled <b>1900</b>: a Belgian officer with a whip stands over Congolese workers carrying rubber. Right, labelled <b>Today</b>: a man in a suit holding a smartphone stands over Congolese children digging for <b>cobalt</b>. A banker in the corner holds a paper labelled <b>\"Debt: Mobutu, $\".</b> The title reads <i>\"Independence?\"</i>",
    q: "Explain the cartoonist's message. Use at least two specific examples from class.",
    points: ["Compares colonialism (King Leopold, rubber, direct control) to neocolonialism (cobalt, debt, corporations)","Explains odious debt with Mobutu","Mentions Lumumba's overthrow and Western support for Mobutu in the Cold War","Notes what changed (indirect control, labour 'optional' but driven by poverty) and what stayed the same (outsiders profit, Congolese bear the cost)","Links to global consumer demand (phones)"],
    model: "The cartoon argues that the Congo's independence hasn't ended its exploitation: colonialism has become neocolonialism. Under King Leopold II, Congolese were forced to collect rubber under threat of violence, and an estimated 10 million died. Today Congolese, including children, dig cobalt for the world's phones and batteries. The labour is 'optional' but driven by poverty, and outside powers and consumers still get rich while the Congolese bear the cost. The banker represents odious debt: after Patrice Lumumba was overthrown and killed in 1961 with Belgian and CIA involvement, the West backed Joseph Mobutu, who borrowed billions and stole much of it. After 1997 the Congolese people still owed that debt. Control moved from direct political ownership to indirect control through debt and dependency."
  },
  {
    title: "The Ladder",
    desc: "A tall ladder labelled <b>Rostow's Stages of Growth</b>. At the top, a man labelled <b>Rich Countries</b> lounges with shopping bags. Halfway up, he has <b>kicked away the lower rungs</b>, which lie broken on the ground labelled <b>\"colonialism,\" \"debt,\" \"trade rules.\"</b> A man labelled <b>Africa</b> stands at the bottom. The rich man calls down: <i>\"Just climb like we did!\"</i>",
    q: "Explain the cartoonist's message. Use at least two specific examples from class.",
    points: ["Explains Rostow's 5 stages and the idea that every country follows one path","Critique: ignores colonialism and that newcomers must compete with countries already rich","Gives an example of a broken rung: cash crops, colonial railways, debt trap, SAPs, WTO rules","Links to another theory: AJR's extractive institutions, poverty traps","Notes the Cold War / 'non-communist manifesto' context or mass consumption critique"],
    model: "The cartoon criticizes Walt Rostow's Stages of Economic Growth (1960), which claims every country can climb the same five steps from traditional society to high mass consumption. The rich man's advice ignores that rich countries kicked away the ladder: colonialism left Africa with extractive institutions, cash-crop economies and railways built from mine to port for extraction, not development. After independence the debt trap and IMF Structural Adjustment Programs forced countries to cut schools and clinics, and WTO rules let rich countries subsidize their farmers while poor countries had to open their markets. Critics of Rostow say his model ignores colonialism, assumes one path for everyone, and only describes the stages without explaining why some countries get stuck, for example in a poverty trap."
  }
];
