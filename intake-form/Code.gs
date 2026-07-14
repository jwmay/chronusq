/**
 * Chronus Quantum Website — Client Intake Form Builder
 *
 * Creates a Google Form to collect design decisions from Xiaosong Li
 * for the new ChronusQ website (chronusquantum.org).
 *
 * HOW TO RUN:
 *   1. Go to https://script.google.com and create a New project.
 *   2. Replace the default Code.gs contents with this file, then Save.
 *   3. Select buildChronusQIntakeForm in the function dropdown and Run.
 *   4. Authorize when prompted (it only touches Forms/Drive on your account).
 *   5. Open the Execution log — it prints the edit URL and the share URL.
 *
 * The form is created in your Google Drive. Review/tweak it in the Forms
 * editor before sending the share link.
 */

function buildChronusQIntakeForm() {
  var form = FormApp.create('Chronus Quantum Website — Design Decisions');

  form.setDescription(
    'Hi Xiaosong,\n\n' +
    'Before I start building the new ChronusQ website, I want to lock down a few ' +
    'directional decisions so the site I build is the one you actually want — ' +
    'especially with the v1.0 release coming Summer 2026.\n\n' +
    'This should take about 10 minutes. Almost everything is multiple choice, and ' +
    '"trust your instincts, Joseph" is a valid answer throughout. You can edit your ' +
    'responses after submitting if you change your mind.\n\n' +
    '— Joseph'
  );

  form.setProgressBar(true);
  form.setAllowResponseEdits(true);
  form.setCollectEmail(false);
  form.setConfirmationMessage(
    'Thanks, Xiaosong! I\'ll turn these into design mockups and follow up soon. ' +
    'You can use the link above to edit your answers anytime before we start building.'
  );

  // ---------------------------------------------------------------
  // Section 1 — The Big Picture
  // ---------------------------------------------------------------

  form.addMultipleChoiceItem()
    .setTitle('When someone lands on chronusquantum.org, what is the ONE thing you most want them to do?')
    .setHelpText('The homepage will be designed around this single action.')
    .setChoiceValues([
      'Download / install the software',
      'Understand what ChronusQ can do (methods & capabilities)',
      'Get to the documentation and start running calculations',
      'See the science — visualizations, results, publications'
    ])
    .showOtherOption(true)
    .setRequired(true);

  form.addTextItem()
    .setTitle('In three words or short phrases, how should the site make a visitor feel about ChronusQ?')
    .setHelpText('Examples: "cutting-edge, rigorous, welcoming" or "serious, established, powerful."')
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Which overall style direction fits best?')
    .setChoiceValues([
      'Clean & academic — in the spirit of the Li Group site (uwligroup.org)',
      'Modern software product — bold headline, polished landing page, startup energy',
      'Imagery-forward — scientific visualizations front and center, more like a portfolio',
      'Docs-first & minimal — get people to installation and documentation fast',
      'Trust your instincts, Joseph'
    ])
    .setRequired(true);

  // ---------------------------------------------------------------
  // Section 2 — Look & Feel
  // ---------------------------------------------------------------

  form.addPageBreakItem()
    .setTitle('Look & Feel')
    .setHelpText('A few quick calls on the visual side.');

  form.addMultipleChoiceItem()
    .setTitle('Color scheme?')
    .setChoiceValues([
      'Light — bright, clean background',
      'Dark — dark background, works well with glowing visualizations',
      'Mostly light with a dark hero/accent sections',
      'No preference — designer\'s choice'
    ])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('What should happen with the ChronusQ logo?')
    .setChoiceValues([
      'Keep the current logo as-is',
      'Refresh / modernize the current logo',
      'Design a new logo from scratch',
      'No strong feelings — whatever fits the site'
    ])
    .setRequired(true);

  form.addGridItem()
    .setTitle('Take a quick look at these sites and rate each one on gut feel.')
    .setHelpText(
      'Open the ones you have time for (skip any you don\'t):\n\n' +
      'PySCF — https://pyscf.org\n' +
      'Psi4 — https://psicode.org\n' +
      'Q-Chem — https://www.q-chem.com\n' +
      'ORCA (FACCTs) — https://www.faccts.de/orca/\n' +
      'Quantum ESPRESSO — https://www.quantum-espresso.org\n' +
      'Li Group site — https://uwligroup.org\n' +
      'Old ChronusQ site (2020 archive) — http://web.archive.org/web/20200920042731/https://www.chronusquantum.org/'
    )
    .setRows([
      'PySCF',
      'Psi4',
      'Q-Chem',
      'ORCA (FACCTs)',
      'Quantum ESPRESSO',
      'Li Group site',
      'Old ChronusQ site (archive)'
    ])
    .setColumns([
      'Love it',
      'Like parts of it',
      'Neutral',
      'Not for us'
    ]);

  form.addParagraphTextItem()
    .setTitle('Did anything stand out — good or bad — on those sites?')
    .setHelpText(
      'Even a sentence helps, e.g. "liked the dark hero on X" or "Y feels dated." ' +
      'Also welcome: any other site, in any field, whose look you admire.'
    );

  // ---------------------------------------------------------------
  // Section 3 — Content & Structure
  // ---------------------------------------------------------------

  form.addPageBreakItem()
    .setTitle('Content & Structure')
    .setHelpText('What the site needs to contain.');

  form.addCheckboxItem()
    .setTitle('Which sections must the site include?')
    .setHelpText('Check everything the site can\'t launch without. I\'ll decide layout and priority.')
    .setChoiceValues([
      'Features / capabilities overview',
      'Getting started / installation',
      'Documentation (hosted or linked)',
      'Publications & how to cite',
      'News / release announcements',
      'Team, developers & funding acknowledgments (NSF)',
      'Gallery of scientific visualizations',
      'Tutorials / worked examples',
      'Contact'
    ])
    .showOtherOption(true)
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Where should documentation live?')
    .setChoiceValues([
      'Keep it on the GitHub wiki — the site just links out',
      'Host the docs on the new site itself',
      'Start with links to GitHub, migrate docs to the site later',
      'Your call, Joseph'
    ])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Will the site have a news section, and who would keep it current?')
    .setHelpText('An out-of-date news feed looks worse than none at all, so this is worth deciding honestly.')
    .setChoiceValues([
      'Yes — group members will post updates regularly',
      'Yes, but release announcements only',
      'No news section — keep the site evergreen',
      'Not sure yet'
    ])
    .setRequired(true);

  // ---------------------------------------------------------------
  // Section 4 — Features & Extras
  // ---------------------------------------------------------------

  form.addPageBreakItem()
    .setTitle('Features & Extras')
    .setHelpText('Optional functionality — only pick what you\'d genuinely want.');

  form.addCheckboxItem()
    .setTitle('Which extras are worth having?')
    .setChoiceValues([
      'Mailing list signup (release announcements)',
      '"Copy citation" button (BibTeX / formatted reference)',
      'Site-wide search',
      'Download / release statistics',
      'Short video or animation on the homepage',
      'None of these — keep it lean'
    ])
    .showOtherOption(true);

  // ---------------------------------------------------------------
  // Section 5 — Logistics
  // ---------------------------------------------------------------

  form.addPageBreakItem()
    .setTitle('Logistics')
    .setHelpText('Last page — practical details.');

  form.addMultipleChoiceItem()
    .setTitle('Domain: stick with chronusquantum.org?')
    .setChoiceValues([
      'Yes — keep chronusquantum.org',
      'No — I have a different domain in mind (tell me in "Other")',
      'Not sure — let\'s discuss'
    ])
    .showOtherOption(true)
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('After launch, who updates the site content?')
    .setChoiceValues([
      'Group members — editing needs to be easy for non-developers',
      'Joseph, on request',
      'Content will rarely change after launch',
      'Not sure yet'
    ])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('When should the site launch?')
    .setChoiceValues([
      'Alongside the v1.0 release (Summer 2026)',
      'Sooner — a solid site now beats a perfect site later',
      'No hard deadline'
    ])
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Anything else?')
    .setHelpText('Must-haves, deal-breakers, half-formed ideas — all welcome.');

  // ---------------------------------------------------------------

  Logger.log('Form created!');
  Logger.log('Edit it here:   ' + form.getEditUrl());
  Logger.log('Share this URL: ' + form.shortenFormUrl(form.getPublishedUrl()));
}
