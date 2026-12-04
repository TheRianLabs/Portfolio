import { projects } from '../data/projectsData.js'

const projectContainer = document.querySelector('.js-project-container');

export function renderProject() {

let projectHTML = '';

projects.forEach(project => {
    let techStacks = '';

    project.stacks.forEach(stack => {

        techStacks += `
            <span>${stack}</span>
        `
    })

    projectHTML += `
        <div class="card-container">
            <div class="image-container">
                <img 
                    src="${project.img}" 
                    alt="${project.name}"
                    width="500"
                    height="250"
                    class="project-img"
                    loading="lazy"
                    >
                <!-- <p class="badge">Live</p> -->
            </div>

            <div class="card-information">
                <h2 class="card-title">${project.name}</h2>
                <p>${project.description}</p>

                <div class="project-track">
                    ${techStacks}
                </div>

                <div class="card-links">
                    <a 
                        href="${project.demo}" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        class="button button-primary"
                        >Live demo</a>
                    <a 
                        href="${project.repo}" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        class="button button-secondary"
                        >View on GitHub</a>
                </div>
            </div>
        </div>
    `
});

projectContainer.innerHTML = projectHTML;

}
