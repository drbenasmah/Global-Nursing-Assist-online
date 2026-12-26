// File: ielts-simulator/gna_books/book2/book2_listening_test4.js
window.GNA_LISTENING_BOOKS = window.GNA_LISTENING_BOOKS || {};
window.GNA_LISTENING_BOOKS.book2 = window.GNA_LISTENING_BOOKS.book2 || {
  bookTitle: "GNA IELTS Listening 2",
  tests: {},
};

window.GNA_LISTENING_BOOKS.book2.tests.b2_l4 = {
  id: "b2_l4",
  title: "Listening Book 2 – Test 4",
  parts: [
    {
      num: 1,
      title: "Part 1",
      subtitle: "Listen and answer questions 1–10.",
      embedUrl:
        "https://drive.google.com/file/d/1H-ZKH0QB7ZPsFZiQ4vuZYn1KGiQMJI2d/preview",
      html: `
        <section class="space-y-3">
          <h3 class="text-base font-bold">Questions 1 and 2</h3>
          <p class="muted-text text-sm text-slate-600">Complete the notes below.<br />Write <strong>NO MORE THAN THREE WORDS</strong> for each answer.</p>

          <div class="border border-slate-300 rounded-xl p-5 bg-slate-50 space-y-3 text-sm">
            <h4 class="font-bold tracking-wide text-slate-800 border-b border-slate-300 pb-2">HOUSE AGENCY</h4>
            <p class="flex flex-wrap items-center gap-2">
              <strong class="w-36">Example — Name:</strong> Paul <strong>SMILEY</strong>
            </p>
            <p class="flex flex-wrap items-center gap-2">
              <strong class="w-36">Address:</strong> Apartment 2,
              <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">1</span>
              <input data-q="1" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-44 bg-white focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Answer..." />
              <span>Newton</span>
            </p>
            <p class="flex flex-wrap items-center gap-2">
              <strong class="w-36">Length of lease:</strong> one year
            </p>
            <p class="flex flex-wrap items-center gap-2">
              <strong class="w-36">Date moved in:</strong>
              <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">2</span>
              <input data-q="2" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-44 bg-white focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Answer..." />
            </p>
          </div>
        </section>

        <section class="pt-4 border-t border-slate-200 space-y-3">
          <h3 class="text-base font-bold">Questions 3–9</h3>
          <p class="muted-text text-sm text-slate-600">Complete the table below.<br />Write <strong>A</strong> if the repair will be done immediately.<br />Write <strong>B</strong> if the repair will be done during the following week.<br />Write <strong>C</strong> if the repair will be done in two or more weeks.</p>

          <div class="overflow-x-auto border border-slate-300 rounded-xl">
            <table class="w-full text-sm text-left border-collapse">
              <thead class="bg-slate-100 border-b border-slate-300">
                <tr>
                  <th colspan="3" class="px-4 py-2 font-bold text-center border-b border-slate-300">REPAIRS</th>
                </tr>
                <tr>
                  <th class="px-4 py-2.5 font-bold border-r border-slate-300">Item</th>
                  <th class="px-4 py-2.5 font-bold border-r border-slate-300">Problem</th>
                  <th class="px-4 py-2.5 font-bold">When to be done</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                <tr>
                  <td class="px-4 py-2.5 border-r border-slate-200">washing machine</td>
                  <td class="px-4 py-2.5 border-r border-slate-200">leaking</td>
                  <td class="px-4 py-2.5 font-semibold text-blue-700">Example &nbsp; A</td>
                </tr>
                <tr>
                  <td class="px-4 py-2.5 border-r border-slate-200">cooker</td>
                  <td class="px-4 py-2.5 border-r border-slate-200">
                    <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">3</span>
                    <input data-q="3" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-40 bg-white focus:ring-2 focus:ring-blue-500 outline-none ml-1" placeholder="Answer..." />
                  </td>
                  <td class="px-4 py-2.5">
                    <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">4</span>
                    <select data-q="4" class="border border-slate-300 rounded px-2 py-1 bg-white ml-1">
                      <option value="">Select...</option>
                      <option>A</option><option>B</option><option>C</option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <td class="px-4 py-2.5 border-r border-slate-200">windows</td>
                  <td class="px-4 py-2.5 border-r border-slate-200">
                    <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">5</span>
                    <input data-q="5" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-40 bg-white focus:ring-2 focus:ring-blue-500 outline-none ml-1" placeholder="Answer..." />
                  </td>
                  <td class="px-4 py-2.5 font-semibold">B</td>
                </tr>
                <tr>
                  <td class="px-4 py-2.5 border-r border-slate-200">
                    <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">6</span>
                    <input data-q="6" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-40 bg-white focus:ring-2 focus:ring-blue-500 outline-none ml-1" placeholder="Answer..." />
                  </td>
                  <td class="px-4 py-2.5 border-r border-slate-200">flickers</td>
                  <td class="px-4 py-2.5">
                    <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">7</span>
                    <select data-q="7" class="border border-slate-300 rounded px-2 py-1 bg-white ml-1">
                      <option value="">Select...</option>
                      <option>A</option><option>B</option><option>C</option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <td class="px-4 py-2.5 border-r border-slate-200">
                    <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">8</span>
                    <input data-q="8" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-40 bg-white focus:ring-2 focus:ring-blue-500 outline-none ml-1" placeholder="Answer..." />
                  </td>
                  <td class="px-4 py-2.5 border-r border-slate-200">torn</td>
                  <td class="px-4 py-2.5">
                    <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">9</span>
                    <select data-q="9" class="border border-slate-300 rounded px-2 py-1 bg-white ml-1">
                      <option value="">Select...</option>
                      <option>A</option><option>B</option><option>C</option>
                    </select>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="pt-4 border-t border-slate-200 space-y-3">
          <h3 class="text-base font-bold">Question 10</h3>
          <p class="muted-text text-sm text-slate-600">Write <strong>NO MORE THAN THREE WORDS or A NUMBER</strong> for each answer.</p>
          <p class="text-sm flex flex-wrap items-center gap-2">
            <span>Workman to call between</span>
            <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">10</span>
            <input data-q="10" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-48 bg-white focus:ring-2 focus:ring-blue-500 outline-none" placeholder="... and ..." />
          </p>
        </section>
      `,
    },
    {
      num: 2,
      title: "Part 2",
      subtitle: "Listen and answer questions 11–20.",
      embedUrl:
        "https://drive.google.com/file/d/1KDSvTJbQlg4u9SqbjDuH258aFcTyha_6/preview",
      html: `
        <section class="space-y-3">
          <h3 class="text-base font-bold">Questions 11 and 12</h3>
          <p class="muted-text text-sm text-slate-600">Circle the correct letters <strong>A–C</strong>.</p>

          <div class="space-y-2 text-sm">
            <p class="font-semibold">11. At Rainforest Lodge there aren't any ...</p>
            <label class="block cursor-pointer"><input type="radio" name="q11" data-q="11" value="A" class="mr-2" /><strong>A</strong> telephones or TVs.</label>
            <label class="block cursor-pointer"><input type="radio" name="q11" data-q="11" value="B" class="mr-2" /><strong>B</strong> newspapers or TVs.</label>
            <label class="block cursor-pointer"><input type="radio" name="q11" data-q="11" value="C" class="mr-2" /><strong>C</strong> telephones or newspapers.</label>
          </div>

          <div class="space-y-2 text-sm pt-2">
            <p class="font-semibold">12. The guests are told to ...</p>
            <label class="block cursor-pointer"><input type="radio" name="q12" data-q="12" value="A" class="mr-2" /><strong>A</strong> carry their luggage to the cabin.</label>
            <label class="block cursor-pointer"><input type="radio" name="q12" data-q="12" value="B" class="mr-2" /><strong>B</strong> go straight to the restaurant.</label>
            <label class="block cursor-pointer"><input type="radio" name="q12" data-q="12" value="C" class="mr-2" /><strong>C</strong> wait an hour for dinner.</label>
          </div>
        </section>

        <section class="pt-4 border-t border-slate-200 space-y-3">
          <h3 class="text-base font-bold">Questions 13–15</h3>
          <p class="muted-text text-sm text-slate-600">Complete the table below.<br />Write <strong>NO MORE THAN THREE WORDS</strong> for each answer.</p>

          <div class="overflow-x-auto border border-slate-300 rounded-xl">
            <table class="w-full text-sm text-left border-collapse">
              <thead class="bg-slate-100 border-b border-slate-300">
                <tr>
                  <th class="px-4 py-2.5 font-bold border-r border-slate-300">TOUR NAME</th>
                  <th class="px-4 py-2.5 font-bold">DETAILS</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                <tr>
                  <td class="px-4 py-2.5 border-r border-slate-200">Orchid and Fungi</td>
                  <td class="px-4 py-2.5">walking tour</td>
                </tr>
                <tr>
                  <td class="px-4 py-2.5 border-r border-slate-200">Four-Wheel-Drive</td>
                  <td class="px-4 py-2.5">
                    tour to the
                    <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs ml-1">13</span>
                    <input data-q="13" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-44 bg-white focus:ring-2 focus:ring-blue-500 outline-none ml-1" placeholder="Answer..." />
                  </td>
                </tr>
                <tr>
                  <td class="px-4 py-2.5 border-r border-slate-200">Fishing</td>
                  <td class="px-4 py-2.5">to catch lunch</td>
                </tr>
                <tr>
                  <td class="px-4 py-2.5 border-r border-slate-200">Crocodile Cruise</td>
                  <td class="px-4 py-2.5">
                    departs at
                    <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs ml-1">14</span>
                    <input data-q="14" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-36 bg-white focus:ring-2 focus:ring-blue-500 outline-none ml-1" placeholder="Answer..." />
                    daily
                  </td>
                </tr>
                <tr>
                  <td class="px-4 py-2.5 border-r border-slate-200">
                    <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">15</span>
                    <input data-q="15" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-44 bg-white focus:ring-2 focus:ring-blue-500 outline-none ml-1" placeholder="Answer..." />
                  </td>
                  <td class="px-4 py-2.5">departs at sundown</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="pt-4 border-t border-slate-200 space-y-3">
          <h3 class="text-base font-bold">Questions 16–20</h3>
          <p class="muted-text text-sm text-slate-600">Write <strong>NO MORE THAN THREE WORDS</strong> for each answer.</p>

          <div class="space-y-3 text-sm">
            <p class="font-semibold">What THREE items of clothing does the speaker recommend for the rainforest?</p>
            <p class="flex items-center gap-2"><span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">16</span> <input data-q="16" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-52 bg-white focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Answer..." /></p>
            <p class="flex items-center gap-2"><span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">17</span> <input data-q="17" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-52 bg-white focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Answer..." /></p>
            <p class="flex items-center gap-2"><span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">18</span> <input data-q="18" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-52 bg-white focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Answer..." /></p>
          </div>

          <div class="space-y-3 text-sm pt-3">
            <p class="font-semibold">Which TWO things in the rainforest does the speaker give a warning about?</p>
            <p class="flex items-center gap-2"><span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">19</span> <input data-q="19" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-52 bg-white focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Answer..." /></p>
            <p class="flex items-center gap-2"><span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">20</span> <input data-q="20" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-52 bg-white focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Answer..." /></p>
          </div>
        </section>
      `,
    },
    {
      num: 3,
      title: "Part 3",
      subtitle: "Listen and answer questions 21–30.",
      embedUrl:
        "https://drive.google.com/file/d/1OYSbY67F4LWp87tAjhp0NH-8cw0q4uLt/preview",
      html: `
        <section class="space-y-3">
          <h3 class="text-base font-bold">Questions 21–25</h3>
          <p class="muted-text text-sm text-slate-600">Circle the correct letters <strong>A–C</strong>.</p>

          <div class="space-y-2 text-sm">
            <p class="font-semibold">21. These sessions with a counsellor are ...</p>
            <label class="block cursor-pointer"><input type="radio" name="q21" data-q="21" value="A" class="mr-2" /><strong>A</strong> compulsory for all students.</label>
            <label class="block cursor-pointer"><input type="radio" name="q21" data-q="21" value="B" class="mr-2" /><strong>B</strong> available to any students.</label>
            <label class="block cursor-pointer"><input type="radio" name="q21" data-q="21" value="C" class="mr-2" /><strong>C</strong> for science students only.</label>
          </div>

          <div class="space-y-2 text-sm pt-2">
            <p class="font-semibold">22. The counsellor says that new students have to ...</p>
            <label class="block cursor-pointer"><input type="radio" name="q22" data-q="22" value="A" class="mr-2" /><strong>A</strong> spend more time on the college premises.</label>
            <label class="block cursor-pointer"><input type="radio" name="q22" data-q="22" value="B" class="mr-2" /><strong>B</strong> get used to working independently.</label>
            <label class="block cursor-pointer"><input type="radio" name="q22" data-q="22" value="C" class="mr-2" /><strong>C</strong> work harder than they did at school.</label>
          </div>

          <div class="space-y-2 text-sm pt-2">
            <p class="font-semibold">23. John complains that the resource centre ...</p>
            <label class="block cursor-pointer"><input type="radio" name="q23" data-q="23" value="A" class="mr-2" /><strong>A</strong> has limited opening hours.</label>
            <label class="block cursor-pointer"><input type="radio" name="q23" data-q="23" value="B" class="mr-2" /><strong>B</strong> has too few resources.</label>
            <label class="block cursor-pointer"><input type="radio" name="q23" data-q="23" value="C" class="mr-2" /><strong>C</strong> gets too crowded.</label>
          </div>

          <div class="space-y-2 text-sm pt-2">
            <p class="font-semibold">24. The counsellor suggests to John that ...</p>
            <label class="block cursor-pointer"><input type="radio" name="q24" data-q="24" value="A" class="mr-2" /><strong>A</strong> most other students can cope.</label>
            <label class="block cursor-pointer"><input type="radio" name="q24" data-q="24" value="B" class="mr-2" /><strong>B</strong> he needs to study all the time.</label>
            <label class="block cursor-pointer"><input type="radio" name="q24" data-q="24" value="C" class="mr-2" /><strong>C</strong> he should be able to fit in some leisure activities.</label>
          </div>

          <div class="space-y-2 text-sm pt-2">
            <p class="font-semibold">25. Before being able to help John the counsellor needs to ...</p>
            <label class="block cursor-pointer"><input type="radio" name="q25" data-q="25" value="A" class="mr-2" /><strong>A</strong> talk with some of his lecturers.</label>
            <label class="block cursor-pointer"><input type="radio" name="q25" data-q="25" value="B" class="mr-2" /><strong>B</strong> consult his tutor.</label>
            <label class="block cursor-pointer"><input type="radio" name="q25" data-q="25" value="C" class="mr-2" /><strong>C</strong> get more information from him.</label>
          </div>
        </section>

        <section class="pt-4 border-t border-slate-200 space-y-3">
          <h3 class="text-base font-bold">Questions 26–30</h3>
          <p class="muted-text text-sm text-slate-600">Complete the notes below.<br />Write <strong>NO MORE THAN THREE WORDS</strong> for each answer.</p>

          <div class="border border-slate-300 rounded-xl p-5 bg-slate-50 space-y-4 text-sm">
            <div class="space-y-2">
              <h4 class="font-bold tracking-wide text-slate-800">WRITING</h4>
              <ul class="list-disc list-inside space-y-2">
                <li>Pay careful attention to the question</li>
                <li>Leave time to <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs ml-1">26</span> <input data-q="26" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-44 bg-white focus:ring-2 focus:ring-blue-500 outline-none ml-1" placeholder="Answer..." /></li>
              </ul>
            </div>

            <div class="space-y-2 pt-2 border-t border-slate-200">
              <h4 class="font-bold tracking-wide text-slate-800">LISTENING</h4>
              <ul class="list-disc list-inside space-y-2">
                <li>Try to <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs ml-1">27</span> <input data-q="27" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-44 bg-white focus:ring-2 focus:ring-blue-500 outline-none ml-1" placeholder="Answer..." /> lectures</li>
                <li>Check notes with <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs ml-1">28</span> <input data-q="28" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-44 bg-white focus:ring-2 focus:ring-blue-500 outline-none ml-1" placeholder="Answer..." /></li>
              </ul>
            </div>

            <div class="space-y-2 pt-2 border-t border-slate-200">
              <h4 class="font-bold tracking-wide text-slate-800">READING</h4>
              <ul class="list-disc list-inside space-y-2">
                <li>Choose topics of <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs ml-1">29</span> <input data-q="29" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-44 bg-white focus:ring-2 focus:ring-blue-500 outline-none ml-1" placeholder="Answer..." /></li>
                <li>Buy a good <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs ml-1">30</span> <input data-q="30" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-44 bg-white focus:ring-2 focus:ring-blue-500 outline-none ml-1" placeholder="Answer..." /></li>
              </ul>
            </div>
          </div>
        </section>
      `,
    },
    {
      num: 4,
      title: "Part 4",
      subtitle: "Listen and answer questions 31–40.",
      embedUrl:
        "https://drive.google.com/file/d/1AfXQOm_EX_eK6SsVZfGR9nVCfBTGAioa/preview",
      html: `
        <section class="space-y-3">
          <h3 class="text-base font-bold">Questions 31–35</h3>
          <p class="muted-text text-sm text-slate-600">Circle the correct letters <strong>A–C</strong>.</p>

          <div class="space-y-2 text-sm">
            <p class="font-semibold">31. John was first interested in the subject because of something ...</p>
            <label class="block cursor-pointer"><input type="radio" name="q31" data-q="31" value="A" class="mr-2" /><strong>A</strong> he had witnessed.</label>
            <label class="block cursor-pointer"><input type="radio" name="q31" data-q="31" value="B" class="mr-2" /><strong>B</strong> he had read about.</label>
            <label class="block cursor-pointer"><input type="radio" name="q31" data-q="31" value="C" class="mr-2" /><strong>C</strong> he had experienced.</label>
          </div>

          <div class="space-y-2 text-sm pt-2">
            <p class="font-semibold">32. The main research method was ...</p>
            <label class="block cursor-pointer"><input type="radio" name="q32" data-q="32" value="A" class="mr-2" /><strong>A</strong> interviews.</label>
            <label class="block cursor-pointer"><input type="radio" name="q32" data-q="32" value="B" class="mr-2" /><strong>B</strong> questionnaires.</label>
            <label class="block cursor-pointer"><input type="radio" name="q32" data-q="32" value="C" class="mr-2" /><strong>C</strong> observation.</label>
          </div>

          <div class="space-y-2 text-sm pt-2">
            <p class="font-semibold">33. Which pie chart shows the proportion of men and women respondents?</p>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <label class="flex flex-col items-center gap-2 border border-slate-200 rounded-lg p-3 cursor-pointer hover:bg-slate-50">
                <span class="flex items-center gap-1.5 font-semibold"><input type="radio" name="q33" data-q="33" value="A" /> A</span>
                <svg viewBox="0 0 120 120" class="w-24 h-24" aria-label="Pie chart A">
                  <circle cx="60" cy="60" r="45" fill="#e2e8f0" stroke="#334155" stroke-width="1.5" />
                  <path d="M60,60 L60,15 A45,45 0 1,1 18,75 Z" fill="#64748b" stroke="#334155" stroke-width="1" />
                  <text x="72" y="65" font-size="10" fill="#ffffff" text-anchor="middle">Men</text>
                  <text x="38" y="42" font-size="9" fill="#0f172a" text-anchor="middle">Women</text>
                </svg>
              </label>
              <label class="flex flex-col items-center gap-2 border border-slate-200 rounded-lg p-3 cursor-pointer hover:bg-slate-50">
                <span class="flex items-center gap-1.5 font-semibold"><input type="radio" name="q33" data-q="33" value="B" /> B</span>
                <svg viewBox="0 0 120 120" class="w-24 h-24" aria-label="Pie chart B">
                  <circle cx="60" cy="60" r="45" fill="#e2e8f0" stroke="#334155" stroke-width="1.5" />
                  <path d="M60,60 L60,15 A45,45 0 0,1 60,105 Z" fill="#64748b" stroke="#334155" stroke-width="1" />
                  <text x="82" y="64" font-size="10" fill="#ffffff" text-anchor="middle">Men</text>
                  <text x="38" y="64" font-size="9" fill="#0f172a" text-anchor="middle">Women</text>
                </svg>
              </label>
              <label class="flex flex-col items-center gap-2 border border-slate-200 rounded-lg p-3 cursor-pointer hover:bg-slate-50">
                <span class="flex items-center gap-1.5 font-semibold"><input type="radio" name="q33" data-q="33" value="C" /> C</span>
                <svg viewBox="0 0 120 120" class="w-24 h-24" aria-label="Pie chart C">
                  <circle cx="60" cy="60" r="45" fill="#64748b" stroke="#334155" stroke-width="1.5" />
                  <path d="M60,60 L60,15 A45,45 0 0,0 18,75 Z" fill="#e2e8f0" stroke="#334155" stroke-width="1" />
                  <text x="72" y="68" font-size="9" fill="#ffffff" text-anchor="middle">Women</text>
                  <text x="38" y="45" font-size="10" fill="#0f172a" text-anchor="middle">Men</text>
                </svg>
              </label>
            </div>
          </div>

          <div class="space-y-2 text-sm pt-2">
            <p class="font-semibold">34. How many respondents were there?</p>
            <label class="block cursor-pointer"><input type="radio" name="q34" data-q="34" value="A" class="mr-2" /><strong>A</strong> 50–100</label>
            <label class="block cursor-pointer"><input type="radio" name="q34" data-q="34" value="B" class="mr-2" /><strong>B</strong> 100–150</label>
            <label class="block cursor-pointer"><input type="radio" name="q34" data-q="34" value="C" class="mr-2" /><strong>C</strong> 150–200</label>
          </div>

          <div class="space-y-2 text-sm pt-2">
            <p class="font-semibold">35. The most common type of road rage incident involved ...</p>
            <label class="block cursor-pointer"><input type="radio" name="q35" data-q="35" value="A" class="mr-2" /><strong>A</strong> damage to property.</label>
            <label class="block cursor-pointer"><input type="radio" name="q35" data-q="35" value="B" class="mr-2" /><strong>B</strong> personal violence.</label>
            <label class="block cursor-pointer"><input type="radio" name="q35" data-q="35" value="C" class="mr-2" /><strong>C</strong> verbal abuse.</label>
          </div>
        </section>

        <section class="pt-4 border-t border-slate-200 space-y-3">
          <h3 class="text-base font-bold">Questions 36–40</h3>
          <p class="muted-text text-sm text-slate-600">Which group gave the following advice?</p>

          <div class="p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm space-y-1">
            <p>Tick Column <strong>A</strong> &nbsp; if it was mainly women.</p>
            <p>Tick Column <strong>B</strong> &nbsp; if it was mainly men.</p>
            <p>Tick Column <strong>C</strong> &nbsp; if it was both men and women.</p>
          </div>

          <div class="overflow-x-auto border border-slate-300 rounded-xl">
            <table class="w-full text-sm text-left border-collapse">
              <thead class="bg-slate-100 border-b border-slate-300">
                <tr>
                  <th class="px-4 py-2.5 font-bold border-r border-slate-300">Advice</th>
                  <th class="px-4 py-2.5 font-bold text-center border-r border-slate-300 w-14">A</th>
                  <th class="px-4 py-2.5 font-bold text-center border-r border-slate-300 w-14">B</th>
                  <th class="px-4 py-2.5 font-bold text-center w-14">C</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                <tr class="bg-slate-50">
                  <td class="px-4 py-2.5 border-r border-slate-200"><strong>Example</strong> Don't stop to ask directions.</td>
                  <td class="px-4 py-2.5 text-center border-r border-slate-200 text-slate-400">–</td>
                  <td class="px-4 py-2.5 text-center border-r border-slate-200 text-slate-400">–</td>
                  <td class="px-4 py-2.5 text-center font-bold text-blue-700">&#10003;</td>
                </tr>
                <tr>
                  <td class="px-4 py-2.5 border-r border-slate-200"><strong>(36)</strong> Avoid eye contact with other drivers.</td>
                  <td class="px-4 py-2.5 text-center border-r border-slate-200"><input type="radio" name="q36" data-q="36" value="A" /></td>
                  <td class="px-4 py-2.5 text-center border-r border-slate-200"><input type="radio" name="q36" data-q="36" value="B" /></td>
                  <td class="px-4 py-2.5 text-center"><input type="radio" name="q36" data-q="36" value="C" /></td>
                </tr>
                <tr>
                  <td class="px-4 py-2.5 border-r border-slate-200"><strong>(37)</strong> Inform someone of your likely arrival time.</td>
                  <td class="px-4 py-2.5 text-center border-r border-slate-200"><input type="radio" name="q37" data-q="37" value="A" /></td>
                  <td class="px-4 py-2.5 text-center border-r border-slate-200"><input type="radio" name="q37" data-q="37" value="B" /></td>
                  <td class="px-4 py-2.5 text-center"><input type="radio" name="q37" data-q="37" value="C" /></td>
                </tr>
                <tr>
                  <td class="px-4 py-2.5 border-r border-slate-200"><strong>(38)</strong> Ensure car keys are ready when you return to the car.</td>
                  <td class="px-4 py-2.5 text-center border-r border-slate-200"><input type="radio" name="q38" data-q="38" value="A" /></td>
                  <td class="px-4 py-2.5 text-center border-r border-slate-200"><input type="radio" name="q38" data-q="38" value="B" /></td>
                  <td class="px-4 py-2.5 text-center"><input type="radio" name="q38" data-q="38" value="C" /></td>
                </tr>
                <tr>
                  <td class="px-4 py-2.5 border-r border-slate-200"><strong>(39)</strong> Leave plenty of space when parking.</td>
                  <td class="px-4 py-2.5 text-center border-r border-slate-200"><input type="radio" name="q39" data-q="39" value="A" /></td>
                  <td class="px-4 py-2.5 text-center border-r border-slate-200"><input type="radio" name="q39" data-q="39" value="B" /></td>
                  <td class="px-4 py-2.5 text-center"><input type="radio" name="q39" data-q="39" value="C" /></td>
                </tr>
                <tr>
                  <td class="px-4 py-2.5 border-r border-slate-200"><strong>(40)</strong> Keep all doors locked.</td>
                  <td class="px-4 py-2.5 text-center border-r border-slate-200"><input type="radio" name="q40" data-q="40" value="A" /></td>
                  <td class="px-4 py-2.5 text-center border-r border-slate-200"><input type="radio" name="q40" data-q="40" value="B" /></td>
                  <td class="px-4 py-2.5 text-center"><input type="radio" name="q40" data-q="40" value="C" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      `,
    },
  ],
};
