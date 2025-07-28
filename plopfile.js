export default function (plop) {
  plop.setGenerator('component', {
    description: 'Generate a React component with optional folder path',
    prompts: [
      {
        type: 'input',
        name: 'folder',
        message:
          'Where to put the component? (relative to src/, e.g. components, features/Auth)',
        default: 'components',
      },
      {
        type: 'input',
        name: 'name',
        message: 'Component name (e.g., Button)',
      },
    ],
    actions: [
      {
        type: 'add',
        path: 'src/{{folder}}/{{pascalCase name}}/{{pascalCase name}}.jsx',
        templateFile: 'plop-templates/component.jsx.hbs',
      },
      {
        type: 'add',
        path: 'src/{{folder}}/{{pascalCase name}}/{{pascalCase name}}.module.css',
        templateFile: 'plop-templates/component.module.css.hbs',
      },
    ],
  })
}
