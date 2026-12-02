/* ================================================================ PAC · the 50 cards
   Source: a 50-card set Daniel pasted on 2-dec (question + the set's answer). These are the exact test
   questions, so every card shows the set's answer word for word, flashcard style (no multiple choice). */
var APP = {id:"pac50"};
APP.intros = {
  start:"All 50 cards from your set, each with its right answer. Read them by topic, or flip them in Flashcards.",
  guide:"The cards one topic at a time. Say the answer first, then tap the card to see it.",
  
  cards:"Front: the card&rsquo;s question. Back: the set&rsquo;s answer. Space flips, arrows move."
};
var CARDS = [
 /* s, question, answer, note */
 ["found","&ldquo;City on a hill&rdquo; is often used in politics to express the:","Belief that the United States should serve as an example to other nations"],
 ["court","The ____ prohibits Congress from creating a national religion:","Establishment Clause"],
 ["branch","The Judicial branch is described in Article ___ of the Constitution:","III"],
 ["branch","How many branches are there in the Federal Government?","Three"],
 ["elect","According to the original Constitution, Senate terms are served for:","Six years"],
 ["branch","What part of the government has the power to declare war?","Congress"],
 ["elect","A formal constitutional requirement for becoming president:","One must be a natural-born citizen"],
 ["elect","Members of the House of Representatives are:","Elected directly by the people"],
 ["ideas","Thinking of political parties in America, we generally have ____:","Two main parties that compete for influence"],
 ["ideas","Libertarians are opposed to governmental intervention ____:","In both the economic and social spheres"],
 ["branch","The Great (Connecticut) Compromise provided for:","A bicameral legislature"],
 ["branch","The executive branch is described in Article ___:","II"],
 ["court","Assuming good behavior, federal judges serve a term of ___:","Life"],
 ["branch","The legislative branch is primarily responsible for ___ the law:","Writing"],
 ["court","Judicial review grants the judiciary the authority to:","Invalidate the actions of other branches of government"],
 ["court","The Chief Justice of the United States is:","John Roberts"],
 ["branch","Who is the commander in chief of the U.S. military?","The President"],
 ["court","Which Supreme Court case ruled that racially segregated education was unconstitutional?","Brown v. Board of Education"],
 ["ideas","Enterprise or capitalism exists insofar as:","Individual citizens create, exchange, and control goods and resources"],
 ["faith","Scripture clearly teaches that ____:","Government has the authority to use force to punish evil-doers"],
 ["faith","The Apostle Paul makes it clear that Christians are commanded to ____:","All of the answers provided are correct","The card does not show the choices. Paul&rsquo;s commands are: submit to the governing authorities and pay taxes and honor (Romans 13:1&ndash;7), and pray for kings and all in authority (1 Timothy 2:1&ndash;2). So &ldquo;all of the above&rdquo; is right."],
 ["found","In American government, the majority has the power to do whatever it wishes:","False","The Constitution limits the majority (the Bill of Rights, checks and balances)."],
 ["elect","The United States Electoral College:","Is a constitutionally mandated assembly that elects the president"],
 ["elect","The number of U.S. Senators per state is:","Equal, with each state having two Senators"],
 ["branch","The Judicial Branch is primarily responsible for ____ the law:","Interpreting"],
 ["branch","The executive branch is primarily responsible for ____ the law:","Enforcing and implementing"],
 ["branch","The legislative branch is described in Article ___:","I"],
 ["ideas","Liberals are correctly described by all of the following EXCEPT:","They believe traditional values should be upheld even at considerable cost to citizens who disagree with those values","That line describes social conservatives, which is why it is the EXCEPT."],
 ["court","Our civil liberties are found in:","The U.S. Constitution, the Bill of Rights, and other constitutional amendments"],
 ["court","The First Amendment protects all of these freedoms EXCEPT:","Protection against self-incrimination","That one is in the Fifth Amendment. The First covers religion, speech, press, assembly and petition."],
 ["elect","Which accurately describes the President&rsquo;s veto power?","A president can threaten to veto a bill to influence decision making, because Congress is usually&hellip;","(The answer is cut off like this on the card itself.)"],
 ["court","The &ldquo;wall of separation&rdquo; between church and state phrase appears in:","Thomas Jefferson&rsquo;s letters","Jefferson&rsquo;s 1802 letter to the Danbury Baptists. The phrase is not in the Constitution."],
 ["elect","The number of U.S. Representatives per state is:","Determined by the state&rsquo;s population"],
 ["found","A major distinction of the U.S. from other countries is a widespread belief in ____:","Individual responsibility"],
 ["court","The theory that judges should look to how the Constitution was understood by those who wrote and ratified it:","Originalism"],
 ["found","The inalienable rights in the Declaration of Independence:","Life, liberty, and the pursuit of happiness"],
 ["court","Jim Crow laws mandated:","Segregation of the races in most social relations"],
 ["ideas","Two possible reasons there has never been a major socialist movement in the U.S.:","Support for economic competition and a distrust of central government authority"],
 ["branch","One power of the Federal Government:","Make treaties"],
 ["faith","According to the Bible, government derives its power and authority from ____:","God","Romans 13:1: there is no authority except from God."],
 ["elect","Voter turnout in America is best described as:","Somewhat low but cyclical, with more voters in presidential elections and fewer otherwise"],
 ["elect","The two phases of most American elections:","Primary election and general election"],
 ["found","The best one-word definition of America&rsquo;s government:","Republic"],
 ["elect","If no candidate wins a majority of the Electoral College vote:","The U.S. House of Representatives selects the President from the top three candidates"],
 ["found","Principal author of the Declaration of Independence:","Thomas Jefferson"],
 ["found","The principle of popular sovereignty refers to:","The idea that all political power is derived from the people"],
 ["found","&ldquo;We hold these truths to be self-evident, that all men are created equal&hellip;&rdquo; is found in:","The Declaration of Independence"],
 ["found","How does direct democracy differ from representative democracy?","In representative democracy, elected officials make laws on behalf of citizens; direct democracy includes all citizens"],
 ["ideas","A Conservative is opposed to government intervention ____:","In both the economic and social spheres"],
 ["faith","Christians, according to the Bible, are able to disobey government ____:","When it commands believers to engage in sinful behavior","Acts 5:29: &ldquo;We must obey God rather than men.&rdquo;"]
];
var GROUPS = [["found","Founding ideas"],["branch","Constitution and branches"],["elect","Congress, president, elections"],["court","Courts and civil liberties"],["ideas","Parties and ideologies"],["faith","Faith and government"]];

APP.sections = GROUPS.map(function(g){
  return {id:g[0], nav:g[1], title:g[1],
    review:CARDS.map(function(c, i){ return c[0] === g[0] ? ['<b>'+(i+1)+'.</b> '+c[1], '<b>'+c[2]+'</b>'+(c[3] ? '<br><span style="color:var(--ink-soft)">'+c[3]+'</span>' : '')] : null; }).filter(Boolean),
    reviewTitle:"The cards"};
});
APP.start = {
  intro:"These are the exact test questions. Every card shows the answer exactly as your set gives it.",
  tables:[{h:"The quick list", rows:[
    ["Articles", "I = legislative (writes the law) &middot; II = executive (enforces) &middot; III = judicial (interprets)"],
    ["Congress", "Senate: 2 per state, 6-year terms. House: by population, elected directly. Declares war."],
    ["President", "Natural-born citizen; commander in chief; no Electoral College majority &rarr; the House picks from the top three."],
    ["Courts", "Judges serve for life on good behavior; judicial review; Chief Justice John Roberts; Brown v. Board; originalism."],
    ["Rights", "Establishment Clause; &ldquo;wall of separation&rdquo; is from Jefferson&rsquo;s letters; self-incrimination is the Fifth, not the First."],
    ["Ideologies", "Libertarians and Conservatives (as the set has them): opposed to intervention in both the economic and social spheres."],
    ["Faith", "Authority comes from God; government may use force to punish evil; disobey only when commanded to sin."]
  ]}],
  go:[["Open the cards by topic","open:found"]]
};

/* flashcards only (Daniel, 2-dec): just the right answers, no multiple choice */
var QB = [];
APP.hideTabs = ["practice"];

APP.tabs = [{id:"cards", label:"Flashcards",
  render:function(root){
    root.innerHTML = '<div class="ga-pick"><span class="label">Topic</span><select id="cGroup"><option value="all">All 50</option>'+GROUPS.map(function(g){ return '<option value="'+g[0]+'">'+g[1]+'</option>'; }).join("")+'</select></div><div id="cCards"></div>';
    var deck = makeCards($("#cCards"));
    function load(){
      var g = $("#cGroup").value;
      deck.load(shuffle(CARDS.map(function(c, i){ return {c:c, i:i}; }).filter(function(x){ return g === "all" || x.c[0] === g; })).map(function(x){
        return {front:'<div class="mid" style="font-family:var(--serif);text-transform:none;letter-spacing:.01em;font-size:clamp(18px,4vw,24px);line-height:1.4">'+x.c[1]+'</div>',
                back:'<div class="bname" style="text-transform:none;letter-spacing:.01em;font-size:clamp(18px,4vw,24px)">'+x.c[2]+'</div>'+(x.c[3] ? '<div class="bsound" style="margin-top:12px;font-size:14px">'+x.c[3]+'</div>' : '')};
      }));
    }
    $("#cGroup").addEventListener("change", load); load();
    APP.tabs[0].keys = function(e){ return deck.keys(e); };
  }}];
APP.tabOrder = ["start","guide","cards","practice"];
