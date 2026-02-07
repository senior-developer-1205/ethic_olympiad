"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "Cases",
      [
        {
          id: "eb1c31c8-c803-4215-9edc-d710d5aa5df7",
          creatorId: "db1c31c8-c803-4215-9edc-d710d5aa5df7",
          levelId: 2,
          caseTypeId: 1,
          name: "Case 1 – AI in Schools",
          question: "Is there anything important that a human teacher can do that an AI bot cannot?",
          caseBody: `It’s the year 2050. Mr. Smith is a very good teacher. He cares about the pastoral and emotional needs of his students as well as helping them to pass their exams. He’s good at communicating not only with students but also with parents and colleagues. His lesson planning is exemplary, and he never misses a deadline. He manages to respond to the needs of individual classes and students, and even volunteers to run an after-school club every day. His students get good results and are fond of him.

          But now Mr. Smith’s school, which is state funded, decides that all teachers should gradually be replaced by AI bots. These AI bots would teach lessons, mark work, attend teacher-parent meetings, tend to the students’ pastoral and emotional needs, and be programmed to handle a variety of situations, including behavior problems. AI teachers can make fine adjustments to their methods based on the students in the class, and never need breaks or leave. And, of course, they’re immune to human error. Furthermore, they automatically accept new policies and assimilate new pedagogical techniques.
          Naturally, the bot would cost the school significantly less money than does Mr. Smith.`,
          videoUrl: "",
        },
        {
          id: "eb1c31c8-c803-4215-9edc-d710d5aa5df1",
          creatorId: "db1c31c8-c803-4215-9edc-d710d5aa5df7",
          levelId: 2,
          caseTypeId: 2,
          name: "Case 2- Karate Kid- Physical Bullying",
          question: "Do Dre’s friends bear any moral responsibility?",
          caseBody: ``,
          videoUrl: "https://vimeo.com/36938888",
        },
        {
          id: "eb1c31c8-c803-4215-9edc-d710d5aa5df2",
          creatorId: "db1c31c8-c803-4215-9edc-d710d5aa5df7",
          levelId: 2,
          caseTypeId: 1,
          name: "Case 3 - Donation Dilemma",
          question: "Are we morally obligated to donate to the more important causes?",
          caseBody: `Patrick, a middle school student, grew up in a family surrounded by art. His father works as a professional painter, and his mother is a singer. Every month, his family donates a portion of their income to a local art gallery that uses the money to fund trips for homeless youth to visit the gallery for free. Patrick’s father used to be homeless himself, so he feels a calling to donate to this cause. In February 2022, Russia invaded Ukraine. The war caused Europe's largest refugee crisis since World War II: around 6.7 million Ukrainians fled the shelling and destruction of their homes. Patrick, who has been keeping up with the news, is shocked by the brutality and wants to do something to help. He decides to hold a cake stall at school to raise money for Ukraine and will donate the proceeds to a local Ukrainian nonprofit organisation that supports families fleeing the war. Patrick’s father is very supportive of Patrick’s initiative and applauds his plan to hold a cake stall. When Patrick asks his father to divert the family’s monthly donation from the art gallery to the Ukrainian nonprofit organisation, his father hesitates. Patrick’s father understands that donating to the Ukrainian organisation is more immediately important, and that it might even save some lives. On the other hand, Patrick’s father doesn’t feel as strong of an obligation to the Ukrainian refugees as he does to the homeless youth that he’s supporting with the donations to the art gallery.`,
          videoUrl: "",
        },
        {
          id: "eb1c31c8-c803-4215-9edc-d710d5aa5df3",
          creatorId: "db1c31c8-c803-4215-9edc-d710d5aa5df7",
          levelId: 2,
          caseTypeId: 2,
          name: "Case 4 – Sarah's Key Lying",
          question: "They clearly lied to the officer. You probably think that is morally all right. But how can their lying be justified if lying is wrong?",
          caseBody: ``,
          videoUrl: "http://vimeo.com/39062700",
        },
        {
          id: "eb1c31c8-c803-4215-9edc-d710d5aa5df4",
          creatorId: "db1c31c8-c803-4215-9edc-d710d5aa5df7",
          levelId: 2,
          caseTypeId: 1,
          name: "Case 5 - Predictive Algorithms in Parole Decisions",
          question: "What use, if any, of predictive algorithms in probation decisions is justifiable?",
          caseBody: `As reported in The Conversation in July, 2023, “Justice systems around the world are using artificial intelligence (AI) to assess people with criminal convictions.” One area in which this technology is used is for making probation decisions. One widely used system, Oasys, works as follows: “The algorithms consume the data probation officers obtain during interviews and information in self-assessment questionnaires completed by the person in question. That data is then used to score a set of risk factors…linked to risks of reoffending.” The link between the information obtained and the risk factor scores is based on scientific research on what sets apart people who reoffend from people who don’t. The factors include the offender’s age, criminal history, lifestyle, and attitudes.

          These predictive algorithms are supposed to “reduce the burden on understaffed agencies, cut government costs and—ideally—remove human bias”.  In so doing, they address what is undoubtedly a serious problem, as the criminal justice system is notorious for meting out wildly disparate punishments for similar crimes. Ironically, though, the main concern about such algorithms is that they’ll make the bias problem even worse than it already is.
          
          However, there is a more profound worry lurking: a worry about procedural justice that is nicely captured by the reaction of Darnell Gates who, after finding out that his onerous probation requirements were due to his having been deemed high risk by a predictive algorithm, said, “You mean to tell me I’m dealing with all this because of a computer?” The worry is that, whatever decision is made in an individual probation case, it is unjust that it is so heavily influenced by the workings of a computer program. As pointed out in The Conversation, statistics are generalisations they tell us what’s likely to be true of us based on a limited number of facts about us. Since these predictive algorithms are based on statistics, they’re making recommendations in individual cases in the absence of the full picture of the individual, which might tell a very different story from that told by the statistical picture of the individual.`,
          videoUrl: "",
        },
        {
          id: "eb1c31c8-c803-4215-9edc-d710d5aa5df5",
          creatorId: "db1c31c8-c803-4215-9edc-d710d5aa5df7",
          levelId: 2,
          caseTypeId: 2,
          name: "Case 6 - Modern Family - Video",
          question: "How can viewers distinguish between harmless comedic portrayals of language misunderstandings and potentially harmful perpetuation of stereotypes, especially when it comes to characters like Gloria and her Colombian accent?",
          caseBody: ``,
          videoUrl: "https://vimeo.com/793568966",
        },
        {
          id: "eb1c31c8-c803-4215-9edc-d710d5aa5df6",
          creatorId: "db1c31c8-c803-4215-9edc-d710d5aa5df7",
          levelId: 2,
          caseTypeId: 1,
          name: "Case 7 – Geriatric Parents",
          question: "Is criticism or ridicule of De Niro and Pacino a case of people failing to mind their own business?",
          caseBody: `In 2023 Hollywood legends, Robert De Niro and Al Pacino, made headlines when they announced they had recently become fathers, at the ages of 79 and 83, respectively. (For reference, the mothers of their newborn children are 45 and 29 years old, respectively.) While fathering children past what is generally considered the middle-age period of one’s life (roughly, past one’s mid-sixties) is not unprecedented, it is not particularly common either, and given the De Niro's and Pacino’s celebrity status, the news garnered a lot of media attention.

          Some of this attention was decidedly negative. As one can expect when reading reactions on the Internet these days, the news was subject to ridicule. And many commentators on platforms such as Twitter/X and Reddit were quick to claim that having a child this late in one’s life is irresponsible and that they felt sorry for the newborn children, who will likely not be able to spend a decade (if that) with their fathers.
          
          At first blush, the concerns raised by readers seem warranted. On the one hand, advanced paternal age increases the risk of one’s children being born with certain genetic disorders, such as cerebral palsy (although this isn’t unique to the father’s age).  On the other hand, older parents might be able to provide greater financial stability (among potential nonmaterial benefits) than younger parents. Furthermore, it seems unfair to suggest that someone. should not be able to exercise their right to reproductive autonomy simply due to their
          advanced age.`,
          videoUrl: "",
        },
        
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Cases", null, {});
  },
};
