export default function (plop) {
  plop.setGenerator('components', {
    description: 'Generate multiple React components',
    prompts: [
      {
        type: 'input',
        name: 'folder',
        message:
          'Where to put the components? (relative to src/, e.g. components, features/Auth)',
        default: 'components',
      },
      {
        type: 'input',
        name: 'names',
        message: 'Component names (comma-separated, e.g., Button, Card, Modal)',
      },
    ],
    actions: function (data) {
      const names = data.names.split(',').map((name) => name.trim())
      const folder = data.folder
      const actions = []

      names.forEach((name) => {
        actions.push({
          type: 'add',
          path: `src/${folder}/{{pascalCase name}}/{{pascalCase name}}.jsx`,
          templateFile: 'plop-templates/component.jsx.hbs',
          data: { name },
        })
        actions.push({
          type: 'add',
          path: `src/${folder}/{{pascalCase name}}/{{pascalCase name}}.module.css`,
          templateFile: 'plop-templates/component.module.css.hbs',
          data: { name },
        })
      })

      return actions
    },
  })
}
