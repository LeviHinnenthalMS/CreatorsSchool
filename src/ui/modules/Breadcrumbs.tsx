import { Fragment } from 'react'
import CTA from '@/ui/CTA'
import { stegaClean } from 'next-sanity'
import type { SanityLink, PageOrPost } from '@/sanity/typeHelpers'

export default async function Breadcrumbs({
	crumbs,
	hideCurrent,
	currentPage,
}: Partial<{
	crumbs: SanityLink[]
	hideCurrent?: boolean
	currentPage: PageOrPost
}>) {
	return (
		<nav className="section py-4 text-sm">
			<ol
				className="flex flex-wrap items-center gap-x-2 gap-y-1"
				itemScope
				itemType="https://schema.org/BreadcrumbList"
			>
				{crumbs?.map((crumb, key) => (
					<Fragment key={key}>
						<Crumb link={crumb} position={key + 1} />

						{(key < crumbs.length - 1 || !hideCurrent) && (
							<li className="text-ink/20" role="presentation">
								/
							</li>
						)}
					</Fragment>
				))}

				<Crumb position={(crumbs?.length || 0) + 2} hidden={hideCurrent}>
					{('title' in (currentPage ?? {}) && (currentPage as { title?: string }).title) ||
						currentPage?.metadata?.title}
				</Crumb>
			</ol>
		</nav>
	)
}

function Crumb({
	link,
	position,
	children,
	hidden,
}: {
	link?: Omit<SanityLink, '_type'>
	position: number
	hide?: boolean
} & React.ComponentProps<'li'>) {
	const label = children || link?.label || link?.internal?.title || link?.external
	const content = (
		<>
			<span itemProp="name" hidden={hidden}>
				{typeof label === 'string' ? stegaClean(label) : label}
			</span>
			<meta itemProp="position" content={position.toString()} />
		</>
	)

	return (
		<li
			className="line-clamp-1"
			itemProp="itemListElement"
			itemScope
			itemType="https://schema.org/ListItem"
		>
			{link ? (
				<CTA
					className="hover:underline"
					link={{ _type: 'link', ...link }}
					itemProp="item"
				>
					{content}
				</CTA>
			) : (
				content
			)}
		</li>
	)
}
