/* Cairn — conteúdo do blogue.
 *
 * O site é escrito em inglês; os comentários do código ficam em português.
 * Os challenges e relatórios publicados devem ser substituídos por conteúdo
 * real à medida que o trabalho da equipa avança.
 */
(function () {
  'use strict';

  window.CAIRN = {
    members: [
      {
        name: 'Ricardo Morim',
        role: 'AI Security & AppSec',
        bio: 'I completed my bachelor\u2019s degree in Informatics Engineering (LEI) at ISEP in 2026 and joined MEIA at ISEP right after. I have professional experience in Application Security and AI Security at Celfocus. In October I moved to Critical Manufacturing as an AI Software Engineer, where I will gain more experience in AI.',
        user: 'ricardomorim',
        photo: 'assets/img/Ricardo.jpeg'
      },
      {
        name: 'Pedro Campos',
        role: 'Software Engineer - AI Security',
        bio: 'I completed my Bachelor\'s degree in Informatics Engineering in 2024. After working in application security, I joined Snyk, where I am now a Software Engineer focused on AI security. I decided to join MEIA to strengthen my foundations in artificial intelligence.',
        user: 'mlw157',
        email: '1211511@isep.ipp.pt',
        photo: 'assets/img/pedro-campos.jpg',
        photoClean: true,
        linkedin: 'https://www.linkedin.com/in/pedro-m-campos/'
      },
      {
        name: 'Pedro Vieira',
        role: 'Software Engineer - Fullstack Developer',
        bio: 'I completed my Bachelor\'s degree in Informatics Engineering in 2025 and work as a fullstack developer at Agile Cloud Solutions, building software for industrial clients. Before that I worked with networks, systems and information security. I joined MEIA to strengthen my foundations in artificial intelligence.',
        user: 'pedrovieira975',
        photo: 'assets/img/pedro-vieira.jpg',
        email: '1260442@isep.ipp.pt',
        linkedin: 'https://www.linkedin.com/in/pedro-vieira-aaba991a1'
      },
      {
        name: 'João Almeida',
        role: 'Software Engineer',
        bio: 'I completed my Bachelor\'s degree in Informatics Engineering in 2019 and currently work as a Software Engineer, with experience in developing scalable solutions, managing projects, and leading teams. I also have experience in Business Intelligence and data analysis. I joined MEIA to deepen my knowledge of Artificial Intelligence and explore new ways of applying AI to solve real-world problems.',
        user: 'JoaoAlmeida147',
        photo: 'assets/img/joao-almeida.jpg',
        email: '1260435@isep.ipp.pt',
        linkedin: 'https://www.linkedin.com/in/joaopgalmeida-dev/'
      },
      {
        name: 'Dinis Laranjeira',
        role: 'Software Engineer - Fullstack Developer',
        bio: 'I completed my Bachelor\'s degree in Informatics and Computer Engineering in 2023. I currently work as a fullstack developer, building applications mostly for government institutions. I joined MEIA to strengthen my foundations in artificial intelligence.',
        user: 'Dinis-Laranjeira',
        email: '1260428@isep.ipp.pt',
        photo: 'assets/img/dinis-laranjeira.jpg',
        linkedin: 'https://www.linkedin.com/in/dinis-laranjeira-140678251/'
      }
    ],

    reports: [
      {
        id: 'week-01',
        title: 'Week 1 - Hello World',
        period: 'Challenge 01 · Week 01',
        status: 'Published',
        excerpt: 'The team got to know one another, explored AI security challenges and defined the initial direction of the project.',
        summary: [
          'Team introductions and background sharing',
          'Brainstorming AI security and expert-system approaches',
          'Defining the project direction and confirming the domain expert'
        ],
        paragraphs: [
          'During the first week, we had the opportunity to meet as a team and get to know each other better. We discussed each member\'s professional background, areas of expertise and interests.',
          'Cybersecurity was assigned to our team because of the background of several members. Within this area, we wanted to address a modern and relevant problem, so we focused our initial brainstorming on the security of AI systems, particularly LLM-based agents. We explored how an expert system could use expert knowledge to identify threats associated with an agent\'s data sources, tools, permissions and external capabilities.',
          'Throughout the week, we refined the idea towards an expert system for AI threat modelling and compliance assessment. The proposed system will analyse a structured description of an AI system to identify potential security threats and recommend suitable controls and security tests. It may also identify compliance requirements that could be relevant to the system being assessed.',
          'We also confirmed Diogo Gomes, Product Security Engineer at Blip, as the project\'s domain expert.'
        ]
      },
      {
        id: 'week-02',
        title: 'Week 2 - Defining the Direction',
        period: 'Challenge 01 · Week 02',
        status: 'Published',
        excerpt: 'The team defined the project\'s scope, explored core expert-system functionalities and met with the domain expert to prepare for knowledge acquisition.',
        summary: [
          'Formal definition and communication of the project topic',
          'Brainstorming the core functionalities of the expert system',
          'First meeting with the domain expert and planning for knowledge acquisition'
        ],
        paragraphs: [
          'During the second week, we took an important step towards consolidating our project. After the initial brainstorming and exploration of different approaches, we formally defined and communicated the topic that will guide the development of our expert system.',
          'Our project will focus on developing an expert system for assessing security risks in AI systems, particularly LLM-based agents. Based on information about an agent\'s architecture, capabilities, data access and existing security controls, the system will use expert knowledge, implemented through Prolog and Drools, to identify potential threats, detect risky data and access paths, recommend appropriate security controls and mitigations, and indicate potentially applicable EU AI Act compliance requirements. A key aspect of the system will be explainability: the system should not only provide conclusions, but also explain the reasoning behind them, including cases where the available information is incomplete or unknown.',
          'With the project scope now established, we started brainstorming possible core functionalities among the team members. We discussed how the different components of the system could interact and what information would be required to support meaningful security assessments. This initial work helped us start translating the project concept into concrete capabilities and provided a clearer foundation for the next stages of development.',
          'This week also marked our first meeting with Diogo Gomes, our domain expert. During the meeting, we presented the defined project topic and discussed some of our initial ideas for the system. Although the discussion was deliberately kept at a high level, it provided an important first opportunity to validate our direction and introduce the expert to the objectives and scope of the project.',
          'Given the central role of the expert in the development of a knowledge-based expert system, we agreed that a deeper knowledge acquisition process will be necessary. The value of the system depends significantly on incorporating domain knowledge that goes beyond what can be derived from general or non-expert knowledge. For this reason, we scheduled a second meeting with Diogo for the following week, with the objective of exploring the domain in greater depth, understanding how security professionals approach the assessment of AI systems, and gathering the knowledge required to define the system\'s rules, reasoning processes and recommendations.',
          'Overall, this week allowed us to move from an initial project idea towards a clearly defined problem and development direction. We now have a concrete scope, an identified technological approach and a domain expert who will play a key role in grounding the knowledge base of the system in real-world cybersecurity expertise.'
        ]
      },
      {
        id: 'week-03',
        title: 'Week 3 - Building the Knowledge Base',
        period: 'Challenge 01 · Week 03',
        status: 'Published',
        excerpt: 'The team divided the research work into themes, validated the rules gathered so far with the domain expert and started the preliminary knowledge acquisition report.',
        summary: [
          'Dividing the research work into three thematic areas',
          'Meeting with the domain expert to validate the rules gathered so far',
          'Starting the preliminary knowledge acquisition report'
        ],
        paragraphs: [
          'During the third week, we focused on organising the research needed to build the system\'s knowledge base. To make this work more structured and efficient, we divided the research into three thematic areas and distributed them among the team members.',
          'The first area focuses on gathering the information needed to characterise the profile of an AI agent, such as its architecture, capabilities, data access, tools and permissions. The second area focuses on researching threats and security controls specific to AI agents. The third area addresses risk assessment and compliance requirements, including the obligations that may apply to the system being assessed. Together, these areas cover the main inputs and conclusions that the expert system will need to reason about.',
          'This week we also held a new meeting with Diogo Gomes, our domain expert. The main goal of the meeting was to validate the rules we had gathered up to that point. His feedback helped us confirm which rules reflect how security professionals actually assess AI systems, and gave us direction for refining the knowledge base in the following stages.',
          'Finally, we started writing the preliminary knowledge acquisition report. This report will document the knowledge gathered from our research and from the meetings with the domain expert, and will serve as the foundation for defining the rules and reasoning processes of the expert system.'
        ]
      },
      {
        id: 'week-04',
        title: 'Week 4 - From Research to Rules',
        period: 'Challenge 01 · Week 04',
        status: 'Published',
        excerpt: 'The team settled the rules by modelling them as decision flowcharts, completed the preliminary knowledge acquisition report and prepared its presentation.',
        summary: [
          'Modelling the gathered knowledge as decision flowcharts',
          'Completing the preliminary knowledge acquisition report',
          'Preparing the presentation of the project objectives'
        ],
        paragraphs: [
          'During the fourth week, the research carried out in the previous weeks was consolidated into a definitive set of rules. Instead of keeping that knowledge as prose, we represented it as decision flowcharts, which proved to be the form that both the team and the domain expert could read and correct directly.',
          'Each flowchart starts from the description of an agent and asks a sequence of questions about its profile. Every decision point is one question, and the answers determine the paths to analyse, the resulting risk level, and the controls and tests to recommend. Answers that are unknown are deliberately treated as the worst case, so that missing information never produces a false sense of safety.',
          'Five flowcharts were produced. Four of them cover threats: the agent\'s access to sensitive data, memory and context poisoning, prompt injection, and unexpected code execution. The fifth covers compliance with the transparency obligations of the EU AI Act, and differs from the others in that it does not assign a risk level. Each of its branches ends instead in whether an obligation is applicable, not applicable, or undetermined for the system being assessed.',
          'With the rules settled, we completed the preliminary knowledge acquisition report. It documents the sources used, the sessions held with the domain expert, and the representation of the knowledge gathered so far. We also prepared a presentation of the project objectives for the class and the course lecturer.',
          'The knowledge is now in a form that can be formalised. The next stage moves from diagrams to an inference engine, where the rules will be implemented, checked for consistency and refined against what the system actually concludes.'
        ]
      },
      {
        id: 'week-05',
        title: 'Week 5 - From Diagrams to a Working System',
        period: 'Challenge 01 · Week 05',
        status: 'Published',
        excerpt: 'The team turned the flowcharts into a single shared specification, implemented the same knowledge twice in Prolog and Drools, and built the interface that runs both.',
        summary: [
          'Writing the flowcharts as one shared specification of the rules',
          'Implementing the same knowledge independently in Prolog and in Drools',
          'Revisiting how the system should treat unknown answers'
        ],
        paragraphs: [
          'During the fifth week we moved from diagrams to a working system. The first step was to write the flowcharts as a single shared specification: every question, every decision, every conclusion and every recommendation was given a stable identifier, so that both implementations would describe the same thing and could later be compared element by element.',
          'With that specification in place, the same knowledge was implemented twice, independently. One implementation uses Prolog, where the decision trees are described as facts and the reasoning searches for a proof. The other uses Drools, where each decision and each branch becomes a rule that fires when the conditions hold. Neither implementation reads the shared specification to reach its conclusions, and neither sees the result of the other. Writing the knowledge twice is deliberate: if the two reach the same conclusion by different routes, we have reason to trust it.',
          'Implementing the rules made us revisit one of the decisions taken the week before. We had planned to treat an unknown answer as the worst case, but once the rules were written we saw that this hides the difference between a risk we identified and a risk we simply could not rule out. The system now explores every possibility an unknown answer allows. When they all lead to the same conclusion, it states it. When they do not, the result is reported as inconclusive, with the worst case shown separately and the missing information named.',
          'We also built the interface. It asks about the agent, hides the questions that no longer apply, and presents the two opinions side by side, each with the reasoning that produced it. The system never picks a winner between the two and never merges them.',
          'By the end of the week the system was running end to end. The next stage is to show that it is right, not only that it works.'
        ]
      },
      {
        id: 'week-06',
        title: 'Week 6 - Validation and Delivery',
        period: 'Challenge 01 · Week 06',
        status: 'Published',
        excerpt: 'The team finished and validated the system, wrote the final report, prepared the pitch, and delivered both the project and the report.',
        summary: [
          'Completing the comparison and the explanations shown to the user',
          'Validating the system against reference scenarios reviewed with the domain expert',
          'Delivering the final project and the final report, and preparing the pitch'
        ],
        paragraphs: [
          'The sixth week was about finishing the system, being able to stand behind it, and delivering it. We completed the part that compares the two opinions and the part that explains them. For every conclusion, the system now shows the path it followed, what to do about it, and what information is missing when an answer was unknown.',
          'Validation was the main effort. We built a set of reference scenarios describing different agents, each with the result we expected for every assessment, and reviewed them with our domain expert. Two different things then had to be checked, and it is worth separating them: whether the two implementations agree with each other, and whether they agree with the expected result. Agreement alone proves nothing: both could share the same mistake. Only the second check tells us the system is right.',
          'Running the scenarios confirmed both: the two implementations reached identical conclusions in every case, and every conclusion matched what we expected. That gave us the confidence to consider the implementation closed and to submit the project.',
          'In parallel, we wrote and delivered the final report, documenting the knowledge gathered, how it was represented, the decisions taken during implementation and what the system deliberately does not do. We were explicit about its limits: it assesses the answers it is given, it does not observe the agent, and it is not a substitute for a formal compliance assessment.',
          'With the project and the report delivered, the remaining work was the pitch. The challenge there is different from writing a report: in a few minutes we have to show why the problem matters, what the system concludes about a real agent, and why the explanation behind the conclusion is as important as the conclusion itself.'
        ]
      },
      {
          id: 'ch2-week-01',
          title: 'Week 1 - A New Challenge',
          period: 'Challenge 02 · Week 01',
          status: 'Published',
          excerpt: 'The team started the second challenge, reviewed its requirements and brainstormed problems that combine machine learning with planning and decision making.',
          summary: [
            'Kick-off of the second challenge and review of its requirements',
            'Brainstorming problems that combine machine learning with planning and decision making',
            'Discussing candidate ideas and the criteria for choosing a project'
          ],
          paragraphs: [
            'This week marked the start of our second challenge. Unlike the first one, which focused on knowledge-based expert systems, this challenge brings together two new courses: Machine Learning and Planning and Decision Making. The goal is no longer to encode expert knowledge by hand, but to learn from data and use what is learned to plan and support decisions.',
            'We began by reviewing the challenge requirements and discussing what each course expects from the project. Our main concern was to find a problem where both parts are genuinely needed, rather than two separate pieces placed side by side.',
            'Most of the week was spent brainstorming. Each member brought ideas from their own background, and we discussed them against three criteria: the availability of suitable data, the existence of a real decision to support, and the relevance of the problem.',
            'No project has been chosen yet. In the coming week we will look deeper into the most promising ideas, check whether suitable data is available and discuss them with the course lecturers before committing to a direction.'
          ]
        },
      {
        id: 'ch2-week-02',
        title: 'Week 2 - Defining the Project',
        period: 'Challenge 02 · Week 02',
        status: 'Published',
        excerpt: 'The team defined the project topic, focused on removing prompt injections from documents processed by AI agents, and outlined the approach for each of its components.',
        summary: [
          'Definition of the project topic and the problem it addresses',
          'Definition of the classifier and identification of candidate datasets',
          'Initial formulation of the search and decision problems'
        ],
        paragraphs: [
          'During the second week, we defined the topic of our project. AI agents often process emails, documents and web pages that may contain hidden malicious instructions, an attack known as prompt injection. When an injection is detected, the usual options are to block the entire document, losing the useful information it contains, or to allow it, leaving the agent exposed to the attack. We propose an intermediate approach, in which only the malicious sentences are removed and the rest of the document is passed to the agent.',
          'For the Machine Learning component, we will develop a classifier, based on classical methods, that estimates the probability of a text containing a prompt injection. Different text representations and learning algorithms will be compared. We also identified candidate public datasets on Hugging Face and GitHub, including labelled sets of benign and malicious texts for training, and datasets such as BIPIA, in which the position of each injection is known, for evaluating the removal.',
          'For the Planning and Decision Making component, cleaning a document will be formulated as a search problem. Each state corresponds to the document with a subset of its sentences removed, each action removes one more sentence, the goal is reached when the probability estimated by the classifier falls below the classification threshold, and the cost increases with the number of sentences removed. This formulation is only meaningful because the classifier evaluates the whole document, or windows of several sentences, so removing one sentence changes the context of the others. If each sentence were classified in isolation, it would be enough to remove those above the threshold, without any search. Greedy best-first search will be used as a baseline and compared with other algorithms covered in the course, such as A*, simulated annealing and genetic algorithms.',
          'The second part of this component is a decision model that determines, for each document, whether it should be allowed, cleaned, sent for human review or blocked. Each option has an associated cost and human review has limited capacity, which makes the decisions interdependent. This problem will be formulated as a linear programming model, similar to the transportation and assignment problems, allowing different scenarios to be analysed by varying the costs, the threshold and the review capacity.',
          'The next step is to prepare the datasets and develop a first version of the classifier, on which both the search and the decision model depend.'
        ]
      },
      {
        id: 'ch2-week-03',
        title: 'Week 3 - From Data to the First Models',
        period: 'Challenge 02 · Week 03',
        status: 'Published',
        excerpt: 'The team worked on the Machine Learning component, from the preparation and analysis of the data to the training and comparison of the first classifiers.',
        summary: [
          'Collection, analysis and preparation of the training data',
          'Training and comparison of the first classifiers',
          'Identification of current limitations and definition of the next steps'
        ],
        paragraphs: [
          'During the third week, we focused on the Machine Learning component of the project, a classifier that estimates the probability of a text containing a prompt injection. The work followed the phases of the CRISP-DM methodology. The classifier must be fast and able to handle texts of any length, since the search will use it to evaluate many excerpts of each document. Letting an attack through is more serious than removing a harmless sentence, so recall on attacks was chosen as the main metric, with the F1 score used to keep a balance with precision.',
          'We combined five public datasets from Hugging Face, with around 38,000 texts, of which about a quarter are attacks. The exploratory analysis showed that the proportion of attacks varies considerably between datasets, which creates the risk of the model learning to recognise the source of a text rather than the attack. It also revealed duplicated texts and some incorrect labels, and showed that most attack techniques appear in only one dataset, which makes generalisation to new sources more difficult. After cleaning the data, 30% was set aside for the final evaluation, and all intermediate decisions were made through cross-validation on the remaining 70%.',
          'Each text is represented using word-level and character-level features, complemented by indicators of obfuscation and a small set of rules for known attack patterns. We compared logistic regression and Naive Bayes with simple baselines, such as a keyword rule, tuning each model and testing which groups of features were worth including. Both models clearly outperformed the baselines, with F1 scores above 0.92 in cross-validation, while the keyword rule detected only about a fifth of the attacks. The character-level features were the ones that improved the results the most.',
          'For now, logistic regression is the best model, with the highest F1 score and better-calibrated probabilities, which is important because the search will use these probabilities directly. The results also point to some weaknesses. Some benign texts, such as long role-play requests, are still confused with attacks, and the strongest signals of benign text are words typical of a single dataset, suggesting that the model still partly recognises the source of the text.',
          'The next steps are to test other models, review and extend the features, and add more datasets to reduce the dependence on the source. We will also evaluate the classifier on a source not seen during training and calibrate its probabilities, before starting the Planning and Decision Making component.'
        ]
      },
      {
    id: 'ch2-week-04',
    title: 'Week 4 - From the Classifier to the Decision',
    period: 'Challenge 02 · Week 04',
    status: 'Published',
    excerpt: 'The team closed the Machine Learning component with the final detector, evaluated the cleaning search and extended the decision model with attack types and the assignment of review work.',
    summary: [
      'Completion of the Machine Learning component and choice of the final detector',
      'Formulation and evaluation of the cleaning search, with six algorithms compared',
      'Extension of the decision model with attack types, severity and reviewers'
    ],
    paragraphs: [
      'During the fourth week the three components advanced in parallel, each in the hands of different members. The Machine Learning one was closed. Six model families were compared against the simple baselines, and calibrated logistic regression remained the best choice, with the probabilities closest to the real frequencies, which matters because the search uses them directly. Evaluated once on the data set aside at the start, it finds 94% of the attacks with a false alarm rate of 1.4%. On sources never seen during training, however, recall falls to between a third and a half: the dependence on the source that we reported last week is still there. Instead of adding datasets, we tried synthetic data, which lifted the hardest attacks from 1% to 48% but paid for it in false alarms, so it was not adopted.',
      'The second component removes sentences from a document until the estimated probability of what is left falls below the threshold. When to start the search turned out to matter more than which sentences to remove: scoring pairs of consecutive sentences instead of the whole document raised the share of long attacked documents on which the search starts from 57% to 100%. Six algorithms were then compared, and they all converge at a similar cost, with the genetic algorithm costing four times more for the same answer. There is no A star and no simulated annealing here, as the proposal had foreseen: the probability is a black box and is not monotone, so no informative heuristic is admissible and the ordered best-first search is what remains of that family.',
      'The same benchmark exposed the real limit, and it is not the algorithm. The smallest removal that satisfies the detector leaves around 80% of the injected task in the document. We therefore trained a second detector for document content, whose benign examples are pieces of real documents, so that instruction language can count as evidence. It lets through less than half as much of the attacker instruction while changing fewer clean documents, although it also flags polite requests of the kind our evaluation does not contain.',
      'The third component was reworked after the feedback that our first formulation was too direct. Each flagged document now receives a type of attack, grouped by what the attacker wants, and a severity taken from published references rather than invented by us, and the review work is assigned to a team of reviewers of different seniority. The result is a transportation problem that also prices one extra review. What lowers the real cost is planning with a limited capacity: a plain threshold rule costs about half again as much, while the types and the seniority rule add little on this batch. One number changed the model: in 45% of the cleaned attacked documents part of the attacker instruction was still there, so the planner cannot take the detector at its word.',
      'We also built a dashboard that scores a text live, shows the trace of the decision and solves the decision model again with other costs, and a single command that rebuilds the data and the models from scratch. The next steps are to measure the cost on business text, confirm the thresholds outside the evaluation, and start the final report and the pitch.'
    ]
  },
      {
        id: 'ch2-week-05',
        title: 'Week 5 - Revisiting the Evaluation',
        period: 'Challenge 02 · Week 05',
        status: 'Published',
        excerpt: 'The team addressed two sources of data leakage, chose the detector using criteria defined in advance and found that detecting an attack is not the same as neutralising it.',
        summary: [
          'Identification of two sources of data leakage and measures to address them',
          'Choice of the detector based on acceptance criteria defined in advance',
          'Analysis of the cleaning results and consolidation of the prototype'
        ],
        paragraphs: [
          'During the fifth week, we re-evaluated the decision model to confirm the reliability of its results and identified two sources of data leakage. Some of the texts used in the evaluation had already been seen by the detectors during training, and the training and test data contained very similar versions of the same attacks. These problems made the results more optimistic than they should have been. We addressed both issues and introduced a check, run before every measurement, which ensures that no model is evaluated on texts it has seen during training, or on very similar versions of them.',
          'The threshold of the new document detector was chosen on a calibration batch, separate from the evaluation data. We then compared this detector with the original one using acceptance criteria defined before analysing the results, so that the choice would not be influenced by them. The new detector performed better on some indicators, achieving a lower cost and letting fewer attacks through, but it altered more benign documents than the criteria allowed. As it did not meet all the acceptance criteria, we kept the original detector.',
          'The revised evaluation also revealed an important limitation of the cleaning. In the calibration batch, part of the malicious instruction was still present in 70% of the attacked documents that the search considered clean (30 of 43). Under the current costs, cleaning is therefore never preferable to blocking, and the adopted plan does not clean any document. Even so, planning with a limited review capacity reduces the cost by 37% compared with a simple threshold rule, although the complete model does not perform significantly better than a greedy heuristic.',
          'In parallel, we consolidated the prototype. The three components are now integrated, automated tests run with every change, and a single script reconstructs the experimental pipeline and reproduces the results obtained so far. Processing new batches of documents from start to finish, however, is not yet implemented. We also developed new experimental features, whose evaluation is still pending. On the methodological side, we identified an admissible heuristic for A* in the window-based formulation. This finding updates the conclusion reached in the fourth week and opens a line of work that remains to be explored.',
          'The main lesson of the week is that detecting an attack does not necessarily mean neutralising it. The search stops when the detector no longer recognises the attack, even if part of the malicious instruction remains in the document. The next step is therefore to improve the cleaning strategy, starting with an approach that removes the whole region of the injection, so that cleaning becomes an effective alternative to blocking.'
        ]
      }
    ],

    projects: [
      {
        id: 'challenge-01',
        name: 'Challenge 01',
        course: 'MEIA · 2026/27',
        period: '2026/27',
        status: 'Completed',
        short: 'An expert system for AI threat modelling and compliance assessment.',
        long: 'We are developing an expert system that analyses AI systems, identifies potential security threats and recommends suitable controls and security tests.',
        weeks: [
          {
            title: 'Week 1 - Hello World',
            date: 'Week 01',
            excerpt: 'Team introductions, initial exploration of AI security and definition of the project direction.',
            tags: ['AI security', 'Project exploration'],
            href: '#/reports/week-01'
          },
          {
            title: 'Week 2 - Defining the Direction',
            date: 'Week 02',
            excerpt: 'The team defined the project\'s scope, explored core expert-system functionalities and met with the domain expert to prepare for knowledge acquisition.',
            tags: ['AI security', 'Expert system', 'Knowledge acquisition'],
            href: '#/reports/week-02'
          },
          {
            title: 'Week 3 - Building the Knowledge Base',
            date: 'Week 03',
            excerpt: 'The team divided the research work into themes, validated the rules gathered so far with the domain expert and started the preliminary knowledge acquisition report.',
            tags: ['Expert system', 'Knowledge acquisition', 'Rule validation'],
            href: '#/reports/week-03'
          },
          {
            title: 'Week 4 - From Research to Rules',
            date: 'Week 04',
            excerpt: 'The team settled the rules by modelling them as decision flowcharts, completed the preliminary knowledge acquisition report and prepared its presentation.',
            tags: ['Expert system', 'Knowledge representation', 'Decision flowcharts'],
            href: '#/reports/week-04'
          },
          {
            title: 'Week 5 - From Diagrams to a Working System',
            date: 'Week 05',
            excerpt: 'The team turned the flowcharts into a single shared specification, implemented the same knowledge twice in Prolog and Drools, and built the interface that runs both.',
            tags: ['Expert system', 'Prolog', 'Drools'],
            href: '#/reports/week-05'
          },
          {
            title: 'Week 6 - Validation and Delivery',
            date: 'Week 06',
            excerpt: 'The team finished and validated the system, wrote the final report, prepared the pitch, and delivered both the project and the report.',
            tags: ['Validation', 'Final report', 'Delivery', 'Pitch'],
            href: '#/reports/week-06'
          }
        ]
      },
      {
        id: 'challenge-02',
        name: 'Challenge 02',
        course: 'MEIA · 2026/27',
        period: '2026/27',
        status: 'In progress',
        short: 'A system for removing prompt injections from documents processed by AI agents.',
        long: 'We are developing a system that detects prompt injections in documents processed by AI agents and removes only the malicious sentences, combining a machine learning classifier with search algorithms and a linear programming decision model.',
        weeks: [
          {
            title: 'Week 1 - A New Challenge',
            date: 'Week 01',
            excerpt: 'The team started the second challenge, reviewed its requirements and brainstormed problems that combine machine learning with planning and decision making.',
            tags: ['Machine learning', 'Planning and decision making', 'Project exploration'],
            href: '#/reports/ch2-week-01'
          },
          {
            title: 'Week 2 - Defining the Project',
            date: 'Week 02',
            excerpt: 'The team defined the project topic, focused on removing prompt injections from documents processed by AI agents, and outlined the approach for each of its components.',
            tags: ['Prompt injection', 'Text classification', 'Search', 'Linear programming'],
            href: '#/reports/ch2-week-02'
          },
          {
            title: 'Week 3 - From Data to the First Models',
            date: 'Week 03',
            excerpt: 'The team worked on the Machine Learning component, from the preparation and analysis of the data to the training and comparison of the first classifiers.',
            tags: ['Machine learning', 'CRISP-DM', 'Data preparation', 'Text classification'],
            href: '#/reports/ch2-week-03'
          },
          {
              title: 'Week 4 - From the Classifier to the Decision',
              date: 'Week 04',
              excerpt: 'The team closed the Machine Learning component with the final detector, evaluated the cleaning search and extended the decision model with attack types and the assignment of review work.',
              tags: ['Machine learning', 'Search', 'Linear programming', 'Prompt injection'],
              href: '#/reports/ch2-week-04'
            },
          {
            title: 'Week 5 - Revisiting the Evaluation',
            date: 'Week 05',
            excerpt: 'The team addressed two sources of data leakage, chose the detector using criteria defined in advance and found that detecting an attack is not the same as neutralising it.',
            tags: ['Data leakage', 'Evaluation', 'Linear programming', 'Prototype'],
            href: '#/reports/ch2-week-05'
          }
        ]
      }
    ]
  };
})();