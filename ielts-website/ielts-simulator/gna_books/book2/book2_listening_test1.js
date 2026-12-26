// File: ielts-simulator/gna_books/book2/book2_test1_listening.js
window.GNA_LISTENING_BOOKS = window.GNA_LISTENING_BOOKS || {};
window.GNA_LISTENING_BOOKS.book2 = window.GNA_LISTENING_BOOKS.book2 || {
  bookTitle: "GNA IELTS Listening 2",
  tests: {},
};

window.GNA_LISTENING_BOOKS.book2.tests.b2_l1 = {
  id: "b2_l1",
  title: "Listening Book 2 – Test 1",
  parts: [
    {
      num: 1,
      title: "Part 1",
      subtitle: "Listen and answer questions 1–10.",
      embedUrl:
        "https://drive.google.com/file/d/15WxftdYKJd1p09Zg66AoBRb-r1OrmFI1/preview",
      html: `
        <section class="space-y-4">
          <div>
            <h3 class="text-base font-bold">Questions 1–5</h3>
            <p class="muted-text text-sm text-slate-600">Complete the form below. Write <strong>NO MORE THAN ONE WORD OR A NUMBER</strong> for each answer.</p>
          </div>
          <div class="border border-slate-300 rounded-xl overflow-hidden">
            <div class="bg-slate-100 border-b border-slate-300 px-4 py-3 text-center">
              <div class="font-bold text-base tracking-wide">VIDEO LIBRARY APPLICATION FORM</div>
            </div>
            <div class="bg-slate-200/70 border-b border-slate-300 px-4 py-2 text-sm grid grid-cols-1 sm:grid-cols-3 gap-1">
              <div class="font-semibold italic text-slate-700">Example: Surname</div>
              <div class="sm:col-span-2 font-bold italic">Jones</div>
            </div>
            <div class="divide-y divide-slate-200 text-sm">
              <div class="px-4 py-3 grid grid-cols-1 sm:grid-cols-3 gap-2 items-center">
                <div class="font-medium">First names:</div>
                <div class="sm:col-span-2 text-slate-700">Louise Cynthia</div>
              </div>
              <div class="px-4 py-3 grid grid-cols-1 sm:grid-cols-3 gap-2 items-center">
                <div class="font-medium">Address:</div>
                <div class="sm:col-span-2 flex flex-wrap items-center gap-2">
                  <span>Apartment 1, 72</span>
                  <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">1</span>
                  <input data-q="1" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-40 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Answer..." />
                  <span>Street, Highbridge</span>
                </div>
              </div>
              <div class="px-4 py-3 grid grid-cols-1 sm:grid-cols-3 gap-2 items-center">
                <div class="font-medium">Post code:</div>
                <div class="sm:col-span-2 flex items-center gap-2">
                  <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">2</span>
                  <input data-q="2" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-44 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Answer..." />
                </div>
              </div>
              <div class="px-4 py-3 grid grid-cols-1 sm:grid-cols-3 gap-2 items-center">
                <div class="font-medium">Telephone:</div>
                <div class="sm:col-span-2 space-y-2">
                  <div>9835 6712 (home)</div>
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">3</span>
                    <input data-q="3" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-44 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Answer..." />
                    <span>(work)</span>
                  </div>
                </div>
              </div>
              <div class="px-4 py-3 grid grid-cols-1 sm:grid-cols-3 gap-2 items-center">
                <div class="font-medium">Driver’s licence number:</div>
                <div class="sm:col-span-2 flex items-center gap-2">
                  <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">4</span>
                  <input data-q="4" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-48 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Answer..." />
                </div>
              </div>
              <div class="px-4 py-3 grid grid-cols-1 sm:grid-cols-3 gap-2 items-center">
                <div class="font-medium">Date of birth:</div>
                <div class="sm:col-span-2 flex flex-wrap items-center gap-2">
                  <span>Day: 25th &nbsp; Month:</span>
                  <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">5</span>
                  <input data-q="5" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-36 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Answer..." />
                  <span>Year: 1977</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="pt-4 border-t border-slate-200 space-y-3">
          <h3 class="text-base font-bold">Questions 6–8</h3>
          <p class="muted-text text-sm text-slate-600">Choose <strong>THREE</strong> letters, <strong>A–F</strong>. What types of films does Louise like?</p>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm" data-multi="6-8" data-max="3">
            <label class="flex items-center gap-2 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50"><input type="checkbox" value="A" /> <strong>A</strong> Action</label>
            <label class="flex items-center gap-2 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50"><input type="checkbox" value="B" /> <strong>B</strong> Comedies</label>
            <label class="flex items-center gap-2 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50"><input type="checkbox" value="C" /> <strong>C</strong> Musicals</label>
            <label class="flex items-center gap-2 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50"><input type="checkbox" value="D" /> <strong>D</strong> Romance</label>
            <label class="flex items-center gap-2 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50"><input type="checkbox" value="E" /> <strong>E</strong> Westerns</label>
            <label class="flex items-center gap-2 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50"><input type="checkbox" value="F" /> <strong>F</strong> Wildlife</label>
          </div>
        </section>

        <section class="pt-4 border-t border-slate-200 space-y-3">
          <h3 class="text-base font-bold">Questions 9 and 10</h3>
          <p class="muted-text text-sm text-slate-600">Write <strong>NO MORE THAN THREE WORDS</strong> for each answer.</p>
          <div class="space-y-3 text-sm">
            <div class="flex flex-wrap items-center gap-2">
              <span class="font-bold">9.</span>
              <span>How much does it cost to join the library?</span>
              <input data-q="9" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-48 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Write answer..." />
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="font-bold">10.</span>
              <span>When will Louise’s card be ready?</span>
              <input data-q="10" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-48 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Write answer..." />
            </div>
          </div>
        </section>
      `,
    },
    {
      num: 2,
      title: "Part 2",
      subtitle: "Listen and answer questions 11–20.",
      embedUrl:
        "https://drive.google.com/file/d/1aXNNmTpQWWoDHBQSbrstP0OFHgb4Zbm4/preview",
      html: `
        <section class="space-y-3">
          <h3 class="text-base font-bold">Questions 11–13</h3>
          <p class="muted-text text-sm text-slate-600">Complete the notes below. Write <strong>NO MORE THAN THREE WORDS</strong> for each answer.</p>
          <div class="border border-slate-300 rounded-xl p-4 space-y-3 text-sm bg-slate-50/50">
            <div class="font-bold text-base">Expedition Across Attora Mountains</div>
            <div>Leader: <strong>Charles Owen</strong></div>
            <div class="flex flex-wrap items-center gap-2">
              <span>• Prepared a</span>
              <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">11</span>
              <input data-q="11" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-44 bg-white" placeholder="Answer..." />
              <span>for the trip</span>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <span>• Total length of trip:</span>
              <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">12</span>
              <input data-q="12" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-44 bg-white" placeholder="Answer..." />
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <span>• Climbed highest peak in</span>
              <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-200 font-bold text-xs">13</span>
              <input data-q="13" type="text" class="border border-slate-300 rounded-md px-2.5 py-1.5 w-44 bg-white" placeholder="Answer..." />
            </div>
          </div>
        </section>

        <section class="pt-4 border-t border-slate-200 space-y-4">
          <h3 class="text-base font-bold">Questions 14 and 15</h3>
          <p class="muted-text text-sm text-slate-600">Choose the correct letter, <strong>A–C</strong>.</p>
          <div class="space-y-2 text-sm">
            <p class="font-semibold">14. What took the group by surprise?</p>
            <label class="block"><input type="radio" name="q14" data-q="14" value="A" class="mr-2" /><strong>A</strong> the amount of rain</label>
            <label class="block"><input type="radio" name="q14" data-q="14" value="B" class="mr-2" /><strong>B</strong> the number of possible routes</label>
            <label class="block"><input type="radio" name="q14" data-q="14" value="C" class="mr-2" /><strong>C</strong> the length of the journey</label>
          </div>
          <div class="space-y-2 text-sm">
            <p class="font-semibold">15. How did Charles feel about having to change routes?</p>
            <label class="block"><input type="radio" name="q15" data-q="15" value="A" class="mr-2" /><strong>A</strong> He reluctantly accepted it.</label>
            <label class="block"><input type="radio" name="q15" data-q="15" value="B" class="mr-2" /><strong>B</strong> He was irritated by the diversion.</label>
            <label class="block"><input type="radio" name="q15" data-q="15" value="C" class="mr-2" /><strong>C</strong> It made no difference to his enjoyment.</label>
          </div>
        </section>

        <section class="pt-4 border-t border-slate-200 space-y-3">
          <h3 class="text-base font-bold">Questions 16–18</h3>
          <p class="muted-text text-sm text-slate-600">Choose <strong>THREE</strong> letters, <strong>A–F</strong>. What does Charles say about his friends?</p>
          <div class="space-y-2 text-sm" data-multi="16-18" data-max="3">
            <label class="flex items-start gap-2 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50"><input type="checkbox" value="A" class="mt-0.5" /> <span><strong>A</strong> He met them at one stage on the trip.</span></label>
            <label class="flex items-start gap-2 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50"><input type="checkbox" value="B" class="mt-0.5" /> <span><strong>B</strong> They kept all their meeting arrangements.</span></label>
            <label class="flex items-start gap-2 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50"><input type="checkbox" value="C" class="mt-0.5" /> <span><strong>C</strong> One of them helped arrange the transport.</span></label>
            <label class="flex items-start gap-2 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50"><input type="checkbox" value="D" class="mt-0.5" /> <span><strong>D</strong> One of them owned the hotel they stayed in.</span></label>
            <label class="flex items-start gap-2 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50"><input type="checkbox" value="E" class="mt-0.5" /> <span><strong>E</strong> Some of them travelled with him.</span></label>
            <label class="flex items-start gap-2 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50"><input type="checkbox" value="F" class="mt-0.5" /> <span><strong>F</strong> Only one group lasted the 96 days.</span></label>
          </div>
        </section>

        <section class="pt-4 border-t border-slate-200 space-y-3">
          <h3 class="text-base font-bold">Questions 19 and 20</h3>
          <p class="muted-text text-sm text-slate-600">Choose <strong>TWO</strong> letters, <strong>A–E</strong>. What does Charles say about the donkeys?</p>
          <div class="space-y-2 text-sm" data-multi="19-20" data-max="2">
            <label class="flex items-start gap-2 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50"><input type="checkbox" value="A" class="mt-0.5" /> <span><strong>A</strong> He rode them when he was tired.</span></label>
            <label class="flex items-start gap-2 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50"><input type="checkbox" value="B" class="mt-0.5" /> <span><strong>B</strong> He named them after places.</span></label>
            <label class="flex items-start gap-2 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50"><input type="checkbox" value="C" class="mt-0.5" /> <span><strong>C</strong> One of them died.</span></label>
            <label class="flex items-start gap-2 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50"><input type="checkbox" value="D" class="mt-0.5" /> <span><strong>D</strong> They behaved unpredictably.</span></label>
            <label class="flex items-start gap-2 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50"><input type="checkbox" value="E" class="mt-0.5" /> <span><strong>E</strong> They were very small.</span></label>
          </div>
        </section>
      `,
    },
    {
      num: 3,
      title: "Part 3",
      subtitle: "Listen and answer questions 21–30.",
      embedUrl:
        "https://drive.google.com/file/d/1xtW95i9k1MGVAXGx4PEuZDohz0hWT9Gs/preview",
      html: `
        <section class="space-y-3">
          <h3 class="text-base font-bold">Questions 21–25</h3>
          <p class="muted-text text-sm text-slate-600">Complete the table below. Write <strong>NO MORE THAN THREE WORDS</strong> for each answer.</p>
          <div class="overflow-x-auto border border-slate-300 rounded-xl">
            <table class="w-full text-sm text-left border-collapse">
              <thead class="bg-slate-100 border-b border-slate-300">
                <tr>
                  <th class="p-3 border-r border-slate-200"></th>
                  <th class="p-3 border-r border-slate-200">Day of arrival</th>
                  <th class="p-3 border-r border-slate-200">Subject</th>
                  <th class="p-3 border-r border-slate-200">Number of books to read</th>
                  <th class="p-3">Day of first lecture</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                <tr>
                  <td class="p-3 font-bold border-r border-slate-200">TIM</td>
                  <td class="p-3 border-r border-slate-200">Sunday</td>
                  <td class="p-3 border-r border-slate-200">History</td>
                  <td class="p-3 border-r border-slate-200"><div class="flex items-center gap-1.5"><span class="font-bold text-xs">23</span><input data-q="23" type="text" class="border border-slate-300 rounded px-2 py-1 w-28" placeholder="..." /></div></td>
                  <td class="p-3">Tuesday</td>
                </tr>
                <tr>
                  <td class="p-3 font-bold border-r border-slate-200">JANE</td>
                  <td class="p-3 border-r border-slate-200"><div class="flex items-center gap-1.5"><span class="font-bold text-xs">21</span><input data-q="21" type="text" class="border border-slate-300 rounded px-2 py-1 w-28" placeholder="..." /></div></td>
                  <td class="p-3 border-r border-slate-200"><div class="flex items-center gap-1.5"><span class="font-bold text-xs">22</span><input data-q="22" type="text" class="border border-slate-300 rounded px-2 py-1 w-28" placeholder="..." /></div></td>
                  <td class="p-3 border-r border-slate-200"><div class="flex items-center gap-1.5"><span class="font-bold text-xs">24</span><input data-q="24" type="text" class="border border-slate-300 rounded px-2 py-1 w-28" placeholder="..." /></div></td>
                  <td class="p-3"><div class="flex items-center gap-1.5"><span class="font-bold text-xs">25</span><input data-q="25" type="text" class="border border-slate-300 rounded px-2 py-1 w-28" placeholder="..." /></div></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="pt-4 border-t border-slate-200 space-y-3 text-sm">
          <h3 class="text-base font-bold">Questions 26–30</h3>
          <p class="muted-text text-sm text-slate-600">Write <strong>NO MORE THAN THREE WORDS</strong> for each answer.</p>
          <div class="space-y-3">
            <div class="flex flex-wrap items-center gap-2"><span class="font-bold">26.</span><span>What is Jane’s study strategy in lectures?</span><input data-q="26" type="text" class="border border-slate-300 rounded px-2.5 py-1.5 w-52" placeholder="Write answer..." /></div>
            <div class="flex flex-wrap items-center gap-2"><span class="font-bold">27.</span><span>What is Tim’s study strategy for reading?</span><input data-q="27" type="text" class="border border-slate-300 rounded px-2.5 py-1.5 w-52" placeholder="Write answer..." /></div>
            <div class="flex flex-wrap items-center gap-2"><span class="font-bold">28.</span><span>What is the subject of Tim’s first lecture?</span><input data-q="28" type="text" class="border border-slate-300 rounded px-2.5 py-1.5 w-52" placeholder="Write answer..." /></div>
            <div class="flex flex-wrap items-center gap-2"><span class="font-bold">29.</span><span>What is the title of Tim’s first essay?</span><input data-q="29" type="text" class="border border-slate-300 rounded px-2.5 py-1.5 w-52" placeholder="Write answer..." /></div>
            <div class="flex flex-wrap items-center gap-2"><span class="font-bold">30.</span><span>What is the subject of Jane’s first essay?</span><input data-q="30" type="text" class="border border-slate-300 rounded px-2.5 py-1.5 w-52" placeholder="Write answer..." /></div>
          </div>
        </section>
      `,
    },
    {
      num: 4,
      title: "Part 4",
      subtitle: "Listen and answer questions 31–40.",
      embedUrl:
        "https://drive.google.com/file/d/1pPpfxQN_PNC797CJVII9T5K4h3i-YQXD/preview",
      html: `
        <section class="space-y-3">
          <h3 class="text-base font-bold">Questions 31–35</h3>
          <p class="muted-text text-sm text-slate-600">Complete the table below. Write <strong>NO MORE THAN THREE WORDS</strong> for each answer.</p>
          <div class="overflow-x-auto border border-slate-300 rounded-xl">
            <table class="w-full text-sm text-left border-collapse">
              <thead class="bg-slate-100 border-b border-slate-300">
                <tr>
                  <th class="p-3 border-r border-slate-200">Course</th>
                  <th class="p-3 border-r border-slate-200">Type of course: duration and level</th>
                  <th class="p-3">Entry requirements</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                <tr>
                  <td class="p-3 font-medium border-r border-slate-200">Physical Fitness Instructor</td>
                  <td class="p-3 border-r border-slate-200"><em>Example:</em> Six-month certificate</td>
                  <td class="p-3">None</td>
                </tr>
                <tr>
                  <td class="p-3 font-medium border-r border-slate-200">Sports Administrator</td>
                  <td class="p-3 border-r border-slate-200"><div class="flex items-center gap-1.5"><span class="font-bold text-xs">31</span><input data-q="31" type="text" class="border border-slate-300 rounded px-2 py-1 w-40" placeholder="..." /></div></td>
                  <td class="p-3"><div class="flex flex-wrap items-center gap-1.5"><span class="font-bold text-xs">32</span><input data-q="32" type="text" class="border border-slate-300 rounded px-2 py-1 w-32" placeholder="..." /><span>in sports administration</span></div></td>
                </tr>
                <tr>
                  <td class="p-3 font-medium border-r border-slate-200">Sports Psychologist</td>
                  <td class="p-3 border-r border-slate-200"><div class="flex items-center gap-1.5"><span class="font-bold text-xs">33</span><input data-q="33" type="text" class="border border-slate-300 rounded px-2 py-1 w-40" placeholder="..." /></div></td>
                  <td class="p-3">Degree in psychology</td>
                </tr>
                <tr>
                  <td class="p-3 font-medium border-r border-slate-200">Physical Education Teacher</td>
                  <td class="p-3 border-r border-slate-200">Four-year degree in education</td>
                  <td class="p-3"><div class="flex items-center gap-1.5"><span class="font-bold text-xs">34</span><input data-q="34" type="text" class="border border-slate-300 rounded px-2 py-1 w-40" placeholder="..." /></div></td>
                </tr>
                <tr>
                  <td class="p-3 font-medium border-r border-slate-200">Recreation Officer</td>
                  <td class="p-3 border-r border-slate-200"><div class="flex items-center gap-1.5"><span class="font-bold text-xs">35</span><input data-q="35" type="text" class="border border-slate-300 rounded px-2 py-1 w-40" placeholder="..." /></div></td>
                  <td class="p-3">None</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="pt-4 border-t border-slate-200 space-y-4">
          <h3 class="text-base font-bold">Questions 36–40</h3>
          <p class="muted-text text-sm text-slate-600">Write the appropriate letters <strong>A–G</strong> against Questions 36–40.</p>
          <div class="bg-slate-100 border border-slate-200 rounded-xl p-4 text-xs sm:text-sm grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            <div><strong>A</strong> the coaching of teams</div>
            <div><strong>B</strong> the support of elite athletes</div>
            <div><strong>C</strong> guidance of ordinary individuals</div>
            <div><strong>D</strong> community health</div>
            <div><strong>E</strong> the treatment of injuries</div>
            <div><strong>F</strong> arranging matches and venues</div>
            <div><strong>G</strong> the rounded development of children</div>
          </div>
          <div class="space-y-2.5 text-sm">
            <div class="flex items-center justify-between border border-slate-200 rounded-lg px-3 py-2">
              <span><strong>36.</strong> Physical Fitness Instructor</span>
              <select data-q="36" class="border border-slate-300 rounded px-2 py-1 bg-white"><option value="">Select...</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select>
            </div>
            <div class="flex items-center justify-between border border-slate-200 rounded-lg px-3 py-2">
              <span><strong>37.</strong> Sports Administrator</span>
              <select data-q="37" class="border border-slate-300 rounded px-2 py-1 bg-white"><option value="">Select...</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select>
            </div>
            <div class="flex items-center justify-between border border-slate-200 rounded-lg px-3 py-2">
              <span><strong>38.</strong> Sports Psychologist</span>
              <select data-q="38" class="border border-slate-300 rounded px-2 py-1 bg-white"><option value="">Select...</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select>
            </div>
            <div class="flex items-center justify-between border border-slate-200 rounded-lg px-3 py-2">
              <span><strong>39.</strong> Physical Education Teacher</span>
              <select data-q="39" class="border border-slate-300 rounded px-2 py-1 bg-white"><option value="">Select...</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select>
            </div>
            <div class="flex items-center justify-between border border-slate-200 rounded-lg px-3 py-2">
              <span><strong>40.</strong> Recreation Officer</span>
              <select data-q="40" class="border border-slate-300 rounded px-2 py-1 bg-white"><option value="">Select...</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select>
            </div>
          </div>
        </section>
      `,
    },
  ],
};
