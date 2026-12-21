(function () {
  const counts = {}
  const types = ['Лк', 'Лб', 'Пз', 'Конс', 'Екз', 'Зал']

  document.querySelectorAll('table.MainTT td').forEach(td => {
    const [subject, type] = td.innerText.trim().split(' ')
    if (!types.includes(type)) return
    if (counts[subject] === undefined) counts[subject] = {}
    counts[subject][type] = (counts[subject][type] || 0) + td.colSpan
  })

  for (const subject in counts) console.log(subject, (counts[subject]))
})()
