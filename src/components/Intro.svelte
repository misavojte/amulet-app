<!-- Informed consent. The experiment starts only after the participant agrees. -->
<script lang="ts">
	import { _ } from 'svelte-i18n';
	import { createEventDispatcher } from 'svelte';
	import Button from './UIButton.svelte';

	export let rounds = 15;

	// The data-processing consent is revealed after the participant has read the first part.
	let revealMore = false;

	const dispatch = createEventDispatcher();
</script>

<div class="my-12 lg:text-lg">
	<h1 class="mb-6 text-center text-3xl font-bold">
		{$_('informedConsent.title')}
	</h1>

	<section class="mb-8">
		<p class="mb-4 text-justify">
			{$_('informedConsent.participation_consent.consent_statement')}
		</p>
		<p class="mb-4 text-justify">
			{$_('informedConsent.participation_consent.research_goal')}
		</p>
		<p class="mb-4 text-justify">
			{$_({
				id: 'informedConsent.participation_consent.experiment_principle',
				values: { rounds }
			})}
		</p>
		<p class="mb-4 text-justify">
			{$_('informedConsent.participation_consent.post_experiment_info')}
		</p>
		<p class="mb-4 text-justify">
			{$_('informedConsent.participation_consent.duration')}
		</p>
	</section>

	<section class="mb-8">
		<h2 class="mb-4 text-2xl font-semibold">
			{$_('informedConsent.participant_rights_and_protection.information_protection_title')}
		</h2>
		<p class="mb-4 text-justify">
			{$_('informedConsent.participant_rights_and_protection.data_storage')}
		</p>
		<p class="mb-4 text-justify">
			{$_('informedConsent.participant_rights_and_protection.withdrawal_right')}
		</p>
		<p class="mb-4 text-justify">
			{$_('informedConsent.participant_rights_and_protection.responsible_person')}
		</p>
		<p class="italic text-gray-700">
			{$_('informedConsent.participant_rights_and_protection.contact')}
		</p>
	</section>

	<section class="mb-8">
		<h2 class="mb-4 text-2xl font-semibold">
			{$_('informedConsent.potential_risks_and_minimization.risk_statement')}
		</h2>
		<p class="mb-4 text-justify">
			{$_('informedConsent.potential_risks_and_minimization.potential_risks')}
		</p>
	</section>

	{#if !revealMore}
		<div class="mb-8 flex justify-center">
			<Button
				text={$_('informedConsent.continue')}
				on:click={() => {
					revealMore = true;
				}}
			/>
		</div>
	{/if}

	{#if revealMore}
		<section class="mb-8">
			<h2 class="mb-4 text-2xl font-semibold">
				{$_('informedConsent.personal_data_processing_consent.processing_consent_title')}
			</h2>
			<p class="mb-4 text-justify">
				{$_('informedConsent.personal_data_processing_consent.consent_declaration')}
			</p>
			<ul class="mb-4 list-inside list-disc">
				<li>{$_('informedConsent.personal_data_processing_consent.personal_data_type_1')}</li>
				<li>{$_('informedConsent.personal_data_processing_consent.personal_data_type_2')}</li>
				<li>{$_('informedConsent.personal_data_processing_consent.personal_data_type_3')}</li>
			</ul>
			<p class="mb-4 text-justify">
				{$_('informedConsent.personal_data_processing_consent.data_processing_purpose')}
			</p>
			<p class="mb-4 text-justify">
				{$_('informedConsent.personal_data_processing_consent.withdrawal_statement')}
			</p>

			<h2 class="mb-4 text-2xl font-semibold">
				{$_('informedConsent.gdpr_rights.rights_statement')}
			</h2>
			<ul class="mb-4 list-inside list-disc">
				<li>{$_('informedConsent.gdpr_rights.right_1')}</li>
				<li>{$_('informedConsent.gdpr_rights.right_2')}</li>
				<li>{$_('informedConsent.gdpr_rights.right_3')}</li>
				<li>{$_('informedConsent.gdpr_rights.right_4')}</li>
				<li>{$_('informedConsent.gdpr_rights.right_5')}</li>
			</ul>

			<p class="mb-4 text-justify">
				{$_('informedConsent.final_declaration.declaration')}
			</p>

			<div class="flex justify-center">
				<Button
					text={$_('informedConsent.agreeAndStart')}
					on:click={() => dispatch('startExperiment')}
				/>
			</div>
		</section>
	{/if}
</div>
