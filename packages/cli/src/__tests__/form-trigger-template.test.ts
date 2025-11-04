import { readFileSync } from 'fs';
import { join } from 'path';

describe('Form Trigger Template', () => {
	let templateContent: string;

	beforeAll(() => {
		const templatePath = join(__dirname, '../../templates/form-trigger.handlebars');
		templateContent = readFileSync(templatePath, 'utf-8');
	});

	describe('Template Structure and Metadata', () => {
		it('should contain required HTML5 doctype and structure', () => {
			expect(templateContent).toContain('<!DOCTYPE html>');
			expect(templateContent).toContain('<html lang=\'en\'>');
			expect(templateContent).toContain('</html>');
		});

		it('should include meta tags for SEO and social sharing', () => {
			expect(templateContent).toContain('<meta name="description" content="{{formDescriptionMetadata}}"');
			expect(templateContent).toContain('<meta property="og:title" content="{{formTitle}}"');
			expect(templateContent).toContain('<meta property="og:description" content="{{formDescriptionMetadata}}"');
			expect(templateContent).toContain('<meta property="og:type" content="website"');
			expect(templateContent).toContain('<meta property="og:image" content="/static/og_image.png"');
		});

		it('should include responsive viewport meta tag', () => {
			expect(templateContent).toContain('<meta name=\'viewport\' content=\'width=device-width, initial-scale=1.0\'');
		});

		it('should have mobile-responsive media queries', () => {
			expect(templateContent).toContain('@media only screen and (max-width: 500px)');
		});

		it('should link to Google Fonts for typography', () => {
			expect(templateContent).toContain('fonts.googleapis.com');
			expect(templateContent).toContain('Open+Sans');
		});

		it('should include n8n favicon', () => {
			expect(templateContent).toContain('https://n8n.io/favicon.ico');
		});
	});

	describe('Critical Change: Multiselect Checkbox Value Attribute', () => {
		it('should include value attribute in multiselect checkbox template', () => {
			// This is the key change from the git diff - adding value="{{label}}" to checkboxes
			const multiselectPattern = /<input type='checkbox' class='multiselect-checkbox' id='\{\{id\}\}' value="\{\{label\}\}" \/>/;
			expect(templateContent).toMatch(multiselectPattern);
		});

		it('should have properly indented multiselect options block', () => {
			const lines = templateContent.split('\n');
			const multiselectStartIdx = lines.findIndex(line => line.includes('{{#each multiSelectOptions}}'));
			
			expect(multiselectStartIdx).toBeGreaterThan(-1);
			
			// Verify consistent indentation after the loop starts
			if (multiselectStartIdx !== -1) {
				const nextLine = lines[multiselectStartIdx + 1];
				expect(nextLine).toContain('<div class=\'multiselect-option\'>');
			}
		});
	});

	describe('CSS Styling and Design System', () => {
		it('should define comprehensive CSS custom properties', () => {
			expect(templateContent).toContain(':root {');
			expect(templateContent).toContain('--font-family: "Open Sans", sans-serif;');
			expect(templateContent).toContain('--color-background: #fbfcfe;');
			expect(templateContent).toContain('--color-submit-btn-bg: #ff6d5a;');
			expect(templateContent).toContain('--border-radius-card: 8px;');
		});

		it('should include styles for all form field types', () => {
			expect(templateContent).toContain('.form-input');
			expect(templateContent).toContain('.multiselect');
			expect(templateContent).toContain('.select-input');
			expect(templateContent).toContain('textarea');
			expect(templateContent).toContain('input[type="file"]');
		});

		it('should style error states', () => {
			expect(templateContent).toContain('.error-hidden');
			expect(templateContent).toContain('.error-show');
			expect(templateContent).toContain('--color-error: #ea1f30;');
		});

		it('should mark required fields with asterisk', () => {
			expect(templateContent).toContain('label.form-required::after');
			expect(templateContent).toContain('content: \' *\';');
			expect(templateContent).toContain('--color-required: #ff6d5a;');
		});

		it('should style radio-select multiselects differently', () => {
			expect(templateContent).toContain('.multiselect[data-radio-select] .multiselect-checkbox');
			expect(templateContent).toContain('border-radius: 50%');
		});
	});

	describe('Form Field Templates', () => {
		it('should include text input field template', () => {
			expect(templateContent).toContain('{{#if isInput}}');
			expect(templateContent).toContain('<input');
			expect(templateContent).toContain('type=\'{{type}}\'');
			expect(templateContent).toContain('placeholder="{{placeholder}}"');
		});

		it('should include textarea field template', () => {
			expect(templateContent).toContain('{{#if isTextarea}}');
			expect(templateContent).toContain('<textarea');
			expect(templateContent).toContain('class=\'form-input {{inputRequired}}\'');
		});

		it('should include select dropdown template', () => {
			expect(templateContent).toContain('{{#if isSelect}}');
			expect(templateContent).toContain('<select');
			expect(templateContent).toContain('{{#each selectOptions}}');
		});

		it('should include multiselect checkbox template', () => {
			expect(templateContent).toContain('{{#if isMultiSelect}}');
			expect(templateContent).toContain('class=\'multiselect {{inputRequired}}\'');
			expect(templateContent).toContain('{{#each multiSelectOptions}}');
		});

		it('should include file input template with clear button', () => {
			expect(templateContent).toContain('{{#if isFileInput}}');
			expect(templateContent).toContain('type=\'file\'');
			expect(templateContent).toContain('accept=\'{{acceptFileTypes}}\'');
			expect(templateContent).toContain('class="clear-button"');
		});

		it('should include hidden input template', () => {
			expect(templateContent).toContain('{{#if isHidden}}');
			expect(templateContent).toContain('type="hidden"');
			expect(templateContent).toContain('value="{{hiddenValue}}"');
		});

		it('should include HTML content field template', () => {
			expect(templateContent).toContain('{{#if isHtml}}');
			expect(templateContent).toContain('class="form-group html"');
			expect(templateContent).toContain('{{{html}}}');
		});
	});

	describe('JavaScript Validation Functions', () => {
		it('should include updateError function', () => {
			expect(templateContent).toContain('function updateError(errorElement, action = \'add\', message = \'\')');
			expect(templateContent).toContain('errorElement.classList.add(\'error-show\')');
			expect(templateContent).toContain('errorElement.classList.remove(\'error-show\')');
		});

		it('should include validateInput function', () => {
			expect(templateContent).toContain('function validateInput(input, errorElement)');
			expect(templateContent).toContain('const value = input.value.trim()');
			expect(templateContent).toContain('const type = input.type');
		});

		it('should include email validation with regex', () => {
			expect(templateContent).toContain('function validateEmailInput(value, errorElement)');
			expect(templateContent).toContain('/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/');
			expect(templateContent).toContain('Enter a valid email address in this field');
		});

		it('should include number validation', () => {
			expect(templateContent).toContain('isNaN(value)');
			expect(templateContent).toContain('Enter only numbers in this field');
		});

		it('should include getSelectedValues function with value attribute preference', () => {
			expect(templateContent).toContain('function getSelectedValues(input)');
			expect(templateContent).toContain('const value = checkbox.value;');
			expect(templateContent).toContain('if (value) {');
			expect(templateContent).toContain('selectedValues.push(value);');
			// This is the key change - preferring value attribute over label text
			expect(templateContent).toContain('} else {');
			expect(templateContent).toContain('const label = input.querySelectorAll(\'label\')[index];');
			expect(templateContent).toContain('selectedValues.push(label.textContent.trim());');
		});

		it('should include getDataValues function for multiselect constraints', () => {
			expect(templateContent).toContain('function getDataValues(input)');
			expect(templateContent).toContain('input.dataset.radioSelect');
			expect(templateContent).toContain('input.dataset.exactSelect');
			expect(templateContent).toContain('input.dataset.maxSelect');
			expect(templateContent).toContain('input.dataset.minSelect');
		});

		it('should include validateMultiselect function with all constraint checks', () => {
			expect(templateContent).toContain('function validateMultiselect(input, errorElement)');
			expect(templateContent).toContain('This field is required');
			expect(templateContent).toContain('You must select ${data.exact} options');
			expect(templateContent).toContain('You must select at least ${data.minSelect} options');
			expect(templateContent).toContain('You can select a maximum of ${data.maxSelect} options');
		});
	});

	describe('Form Submission Handling', () => {
		it('should prevent default form submission', () => {
			expect(templateContent).toContain('form.addEventListener(\'submit\', (e) =>');
			expect(templateContent).toContain('e.preventDefault()');
		});

		it('should use FormData for submission', () => {
			expect(templateContent).toContain('var formData = new FormData()');
			expect(templateContent).toContain('formData.append');
		});

		it('should handle file uploads separately', () => {
			expect(templateContent).toContain('if(filed.type !== \'file\')');
			expect(templateContent).toContain('for (const file of filed.files)');
			expect(templateContent).toContain('if(file.size === 0)');
		});

		it('should serialize multiselect values as JSON', () => {
			expect(templateContent).toContain('document.querySelectorAll(\'.multiselect\').forEach((multiselect)');
			expect(templateContent).toContain('const selectedValues = getSelectedValues(multiselect)');
			expect(templateContent).toContain('formData.append(multiselect.id, JSON.stringify(selectedValues))');
		});

		it('should disable submit button during submission', () => {
			expect(templateContent).toContain('document.querySelector(\'#submit-btn\').disabled = true');
			expect(templateContent).toContain('cursor: \'not-allowed\'');
		});

		it('should show loading spinner during submission', () => {
			expect(templateContent).toContain('document.querySelector(\'#submit-btn span\').style.display = \'inline-block\'');
		});
	});

	describe('Response and Execution Status Handling', () => {
		it('should implement execution status polling', () => {
			expect(templateContent).toContain('const checkExecutionStatus = async ()');
			expect(templateContent).toContain('/n8n-execution-status');
		});

		it('should handle success execution status', () => {
			expect(templateContent).toContain('if (text === "success")');
			expect(templateContent).toContain('form.style.display = \'none\'');
			expect(templateContent).toContain('document.querySelector(\'#submitted-form\').style.display = \'block\'');
		});

		it('should handle form-waiting status', () => {
			expect(templateContent).toContain('if (text === "form-waiting")');
			expect(templateContent).toContain('window.location.replace(formWaitingUrl ?? window.location.href)');
		});

		it('should handle error execution states', () => {
			expect(templateContent).toContain('if(["canceled", "crashed", "error" ].includes(text))');
			expect(templateContent).toContain('Problem submitting response');
		});

		it('should handle null execution status', () => {
			expect(templateContent).toContain('if (text === "null")');
			expect(templateContent).toContain('Could not get execution status');
			expect(templateContent).toContain('Make sure "Save successful production executions" is enabled');
		});

		it('should implement exponential backoff for polling', () => {
			expect(templateContent).toContain('interval = Math.round(interval * 1.1)');
			expect(templateContent).toContain('timeoutId = setTimeout(checkExecutionStatus, interval)');
		});

		it('should handle useResponseData flag', () => {
			expect(templateContent).toContain('const useResponseData = document.getElementById("useResponseData").value');
			expect(templateContent).toContain('if (useResponseData === "true")');
		});

		it('should handle custom redirect URLs', () => {
			expect(templateContent).toContain('if (json?.redirectURL)');
			expect(templateContent).toContain('const url = json.redirectURL.includes("://") ? json.redirectURL : "https://" + json.redirectURL');
		});

		it('should handle custom submitted text', () => {
			expect(templateContent).toContain('if (json?.formSubmittedText)');
			expect(templateContent).toContain('document.querySelector(\'#submitted-content\').textContent = json.formSubmittedText');
		});
	});

	describe('Event Listeners and User Interactions', () => {
		it('should prevent number input scroll behavior', () => {
			expect(templateContent).toContain('document.querySelectorAll("input[type=number]")');
			expect(templateContent).toContain('addEventListener("wheel"');
			expect(templateContent).toContain('event.preventDefault()');
		});

		it('should add event listeners for required inputs', () => {
			expect(templateContent).toContain('requiredInputs.forEach((input)');
			expect(templateContent).toContain('input.addEventListener(\'blur\'');
			expect(templateContent).toContain('input.addEventListener(\'input\'');
		});

		it('should add event listeners for email inputs', () => {
			expect(templateContent).toContain('emailInputs.forEach(function (input)');
			expect(templateContent).toContain('input.addEventListener("input"');
		});

		it('should handle radio-style selection in multiselect', () => {
			expect(templateContent).toContain('if (data.radio)');
			expect(templateContent).toContain('checkbox.addEventListener(\'change\'');
			expect(templateContent).toContain('checkboxes.forEach((cb) => {');
			expect(templateContent).toContain('if (cb !== event.target)');
			expect(templateContent).toContain('cb.checked = false');
		});

		it('should handle file input clear button', () => {
			expect(templateContent).toContain('clearButton.addEventListener(\'click\'');
			expect(templateContent).toContain('fileInput.value = \'\'');
			expect(templateContent).toContain('previousFiles = []');
		});

		it('should preserve file selections using DataTransfer', () => {
			expect(templateContent).toContain('const dataTransfer = new DataTransfer()');
			expect(templateContent).toContain('dataTransfer.items.add(file)');
			expect(templateContent).toContain('fileInput.files = dataTransfer.files');
		});
	});

	describe('Test Mode and Special Features', () => {
		it('should show test notice when in test mode', () => {
			expect(templateContent).toContain('{{#if testRun}}');
			expect(templateContent).toContain('class=\'test-notice\'');
			expect(templateContent).toContain('This is a test version of your form');
		});

		it('should support custom CSS injection', () => {
			expect(templateContent).toContain('{{#if dangerousCustomCss}}');
			expect(templateContent).toContain('{{{ dangerousCustomCss }}}');
		});

		it('should conditionally show n8n attribution', () => {
			expect(templateContent).toContain('{{#if appendAttribution}}');
			expect(templateContent).toContain('Form automated with');
			expect(templateContent).toContain('{{n8nWebsiteLink}}');
		});

		it('should include n8n logo SVG', () => {
			expect(templateContent).toContain('<svg');
			expect(templateContent).toContain('width=\'73\'');
			expect(templateContent).toContain('height=\'20\'');
			expect(templateContent).toContain('viewBox=\'0 0 73 20\'');
		});
	});

	describe('Accessibility and Semantic HTML', () => {
		it('should use semantic form elements', () => {
			expect(templateContent).toContain('<form');
			expect(templateContent).toContain('method=\'POST\'');
			expect(templateContent).toContain('novalidate');
		});

		it('should associate labels with inputs', () => {
			expect(templateContent).toContain('<label');
			expect(templateContent).toContain('for=\'{{id}}\'');
		});

		it('should have submit button with proper type', () => {
			expect(templateContent).toContain('<button id=\'submit-btn\' type=\'submit\'>');
		});

		it('should include error messages for screen readers', () => {
			expect(templateContent).toContain('class=\'{{errorId}} error-hidden\'');
		});
	});

	describe('Data Attributes for Multiselect Constraints', () => {
		it('should support radio-select attribute', () => {
			expect(templateContent).toContain('{{#if radioSelect}}');
			expect(templateContent).toContain('data-radio-select=\'{{radioSelect}}\'');
		});

		it('should support exact-select attribute', () => {
			expect(templateContent).toContain('{{#if exactSelectedOptions}}');
			expect(templateContent).toContain('data-exact-select=\'{{exactSelectedOptions}}\'');
		});

		it('should support min-select attribute', () => {
			expect(templateContent).toContain('{{#if minSelectedOptions}}');
			expect(templateContent).toContain('data-min-select=\'{{minSelectedOptions}}\'');
		});

		it('should support max-select attribute', () => {
			expect(templateContent).toContain('{{#if maxSelectedOptions}}');
			expect(templateContent).toContain('data-max-select=\'{{maxSelectedOptions}}\'');
		});
	});

	describe('Form Submission Success States', () => {
		it('should have submitted form card', () => {
			expect(templateContent).toContain('<div class=\'card\' id=\'submitted-form\' style=\'display: none;\'');
			expect(templateContent).toContain('{{#if formSubmittedHeader}}');
			expect(templateContent).toContain('{{formSubmittedHeader}}');
		});

		it('should have default success message', () => {
			expect(templateContent).toContain('{{else}}');
			expect(templateContent).toContain('<h1 id=\'submitted-header\'>Form Submitted</h1>');
		});

		it('should support custom submitted text', () => {
			expect(templateContent).toContain('{{#if formSubmittedText}}');
			expect(templateContent).toContain('<p id=\'submitted-content\'>');
			expect(templateContent).toContain('{{formSubmittedText}}');
		});

		it('should support redirect URLs', () => {
			expect(templateContent).toContain('{{#if redirectUrl}}');
			expect(templateContent).toContain('<a id=\'redirectUrl\' href=\'{{redirectUrl}}\'');
		});
	});

	describe('HTML Content Field Styling', () => {
		it('should style HTML content fields', () => {
			expect(templateContent).toContain('div.html {');
			expect(templateContent).toContain('div.html h1, div.html h2, div.html h3');
			expect(templateContent).toContain('div.html p');
			expect(templateContent).toContain('div.html ul, div.html ol');
			expect(templateContent).toContain('div.html a');
		});

		it('should define font sizes for HTML headings', () => {
			expect(templateContent).toContain('--font-size-html-h1: 28px;');
			expect(templateContent).toContain('--font-size-html-h2: 20px;');
			expect(templateContent).toContain('--font-size-html-h3: 16px;');
		});
	});
});